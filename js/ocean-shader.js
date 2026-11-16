/**
 * OCEAN SHADER 6-SCENE DAY CYCLE (WebGL GLSL) + LOCALIZED LIQUID GLASS PRO LENS
 * Integración para el Portafolio de Estadística — Movilidad y Transporte (ESPE)
 */

(function () {
    "use strict";

    // =========================================================================
    // PARTE 1: SHADER WEBGL DE OCÉANO Y CICLO DIURNO DE 6 ESCENAS
    // =========================================================================
    const canvas = document.getElementById("webgl_canvas");
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        preserveDrawingBuffer: false,
        powerPreference: "high-performance"
    });

    if (!gl) {
        canvas.style.background = "#061628";
        return;
    }

    const VS = `
    attribute vec2 a;
    void main() { gl_Position = vec4(a, 0.0, 1.0); }
    `;

    const FS = `
    precision highp float;

    uniform vec2  uR;
    uniform float uT, uS, uSc, uBl;

    const float PI  = 3.14159265359;
    const float TAU = 6.28318530718;

    const int SEA_TRACE_STEPS  = 8;
    const int SEA_OCTAVES_GEO  = 3;
    const int SEA_OCTAVES_FRAG = 5;

    const vec2  HASH_DOT   = vec2(127.1, 311.7);
    const float HASH_SCALE = 43758.5453123;

    const mat2  SEA_OCT_M        = mat2(1.6, 1.2, -1.2, 1.6);
    const float SEA_OCT_POWER    = 0.65;
    const float SEA_UV_X_SCALE   = 0.75;
    const float SEA_FREQ_BASE    = 0.16;
    const float SEA_FREQ_MUL     = 1.9;
    const float SEA_AMP_MUL      = 0.22;
    const float SEA_CHOPPY_BLEND = 0.20;
    const float SEA_TRACE_FAR    = 1000.0;

    const float STORM_FADE_LO = 0.500;
    const float STORM_FADE_HI = 0.667;
    const float NIGHT_FADE_LO = 0.667;
    const float NIGHT_FADE_HI = 0.833;

    const float CAM_HEIGHT_START = 5.2;
    const float CAM_HEIGHT_END   = 4.4;
    const float CAM_DRIFT_SPEED  = 0.5;
    const float CAM_PITCH        = 0.20;
    const float CAM_FOCAL        = -1.8;
    const float CAM_BARREL       = 0.10;

    const float SKY_GRAD_EXP = 0.42;

    const float CLOUD_FREQ_A    = 5.5;
    const float CLOUD_FREQ_B    = 8.0;
    const float CLOUD_TIME_A    = 0.012;
    const float CLOUD_TIME_B    = 0.008;
    const float CLOUD_THRESH_LO = 0.62;
    const float CLOUD_THRESH_HI = 0.86;
    const float CLOUD_BLEND_A   = 0.65;
    const float CLOUD_BLEND_B   = 0.35;
    const float CLOUD_HOR_LO    = -0.02;
    const float CLOUD_HOR_HI    = 0.24;
    const float CLOUD_AMT_BASE  = 0.06;
    const float CLOUD_AMT_STORM = 0.22;
    const float CLOUD_DARKEN    = 0.97;
    const float CLOUD_MIX       = 0.35;
    const vec3  CLOUD_COL_CLEAR = vec3(1.00, 0.82, 0.65);
    const vec3  CLOUD_COL_STORM = vec3(0.42, 0.48, 0.56);

    const float SUN_ARC_END      = 0.46;
    const float SUN_ARC_X        = -0.75;
    const float SUN_ARC_Y_SCALE  = 0.38;
    const float SUN_ARC_Y_OFFSET = 0.00;
    const float SUN_GLOW_LO      = -0.10;
    const float SUN_GLOW_HI      = 0.06;
    const float SUN_HALO_EXP_A   = 380.0;
    const float SUN_HALO_SCL_A   = 6.8;
    const float SUN_HALO_EXP_B   = 22.0;
    const float SUN_HALO_SCL_B   = 0.22;
    const float SUN_HALO_EXP_C   = 5.0;
    const float SUN_HALO_SCL_C   = 0.09;
    const float SUN_HALO_EXP_D   = 3.0;
    const float SUN_HALO_SCL_D   = 0.035;
    const float SUN_DISK_LO      = 0.99975;
    const float SUN_DISK_HI      = 0.99998;
    const float SUN_DISK_SCL     = 1.8;
    const float SUN_HORIZON_FALL = 24.0;
    const float SUN_HORIZON_SCL  = 0.11;

    const vec3  MOON_DIR_RAW     = vec3(-0.14, 0.42, -1.0);
    const float MOON_THRESHOLD   = 0.04;
    const float MOON_DISK_LO     = 0.99985;
    const float MOON_DISK_HI     = 0.99998;
    const float MOON_DISK_SCL    = 3.5;
    const vec3  MOON_COL_DISK    = vec3(0.95, 0.97, 1.00);
    const vec3  MOON_COL_CORONA  = vec3(0.88, 0.92, 1.00);
    const float MOON_CORONA_EXP  = 820.0; const float MOON_CORONA_SCL  = 5.0;
    const vec3  MOON_COL_HALO1   = vec3(0.65, 0.75, 0.95);
    const float MOON_HALO1_EXP   = 60.0;  const float MOON_HALO1_SCL   = 0.18;
    const vec3  MOON_COL_HALO2   = vec3(0.40, 0.52, 0.82);
    const float MOON_HALO2_EXP   = 12.0;  const float MOON_HALO2_SCL   = 0.07;

    const float STAR_HOR_LO     = 0.02;
    const float STAR_HOR_HI     = 0.28;
    const float STAR_STORM_SUPP = 0.88;
    const float STAR_NIGHT_SCL  = 2.80;
    const float NIGHT_STARS_THRESHOLD = 0.02;

    const float HZ_MIST_CLEAR   = 38.0;
    const float HZ_MIST_STORM   = 22.0;
    const float HZ_MIST_SCL     = 0.09;
    const float HZ_MIST_STORM_ADD = 0.10;

    const vec3  STORM_SKY_TINT     = vec3(0.91, 0.94, 0.98);
    const float STORM_SKY_TINT_AMT = 0.22;

    const float LT_RATE          = 0.28;
    const float LT_PROB          = 0.30;
    const float LT_DECAY         = 9.0;
    const float LT_BOLT_ELEV_MIN = 0.015;
    const float LT_BOLT_ELEV_MAX = 0.82;
    const vec3  LT_COL_SHEET     = vec3(0.76, 0.86, 1.00);
    const vec3  LT_COL_BOLT      = vec3(0.96, 0.97, 1.00);
    const float LT_SHEET_BRIGHT  = 2.2;
    const float LT_WATER_BRIGHT  = 0.55;

    const float SEA_HORIZON_BLEND  = -0.05;
    const float SEA_HORIZON_EXP    = 0.30;
    const float SEA_MIX_THRESHOLD  = 0.001;
    const float SEA_NORMAL_EPS_K   = 0.10;
    const float FRESNEL_EXP        = 3.0;
    const float FRESNEL_SCL        = 0.65;

    const float REFL_SUN_EXP_A     = 140.0; const float REFL_SUN_SCL_A = 3.0;
    const float REFL_SUN_EXP_B     = 18.0;  const float REFL_SUN_SCL_B = 0.10;

    const vec3  REFL_MOON_COL_A = vec3(0.90, 0.94, 1.00);
    const float REFL_MOON_EXP_A = 320.0;   const float REFL_MOON_SCL_A = 2.40;
    const vec3  REFL_MOON_COL_B = vec3(0.72, 0.82, 0.98);
    const float REFL_MOON_EXP_B = 28.0;    const float REFL_MOON_SCL_B = 0.42;
    const vec3  REFL_MOON_COL_C = vec3(0.50, 0.62, 0.88);
    const float REFL_MOON_EXP_C = 6.0;     const float REFL_MOON_SCL_C = 0.12;

    const float DIFF_WRAP        = 0.4;
    const float DIFF_LIFT        = 0.6;
    const float DIFF_EXP         = 80.0;
    const float DIFF_WATER_SCL   = 0.12;

    const float SSS_ATTEN_K   = 0.001;
    const float SSS_SCL       = 0.18;
    const float SPEC_EXP      = 60.0;

    const float GLITTER_UV_SCL    = 18.0;
    const float GLITTER_TIME_U    = 0.55;
    const float GLITTER_TIME_V    = 0.22;
    const float GLITTER_THRESH    = 0.94;
    const float GLITTER_SCL       = 0.09;

    const vec3  MSPEC_COL_A   = vec3(0.88, 0.93, 1.00);
    const float MSPEC_EXP_A   = 380.0; const float MSPEC_SCL_A = 0.55;
    const vec3  MSPEC_COL_B   = vec3(0.70, 0.80, 0.97);
    const float MSPEC_EXP_B   = 22.0;  const float MSPEC_SCL_B = 0.14;
    const float FOG_SCALE = 1.6;

    const float HOR_EDGE_LO    = -0.008;
    const float HOR_EDGE_HI    = 0.018;
    const float HOR_BLEND      = 0.25;
    const float GRAIN_UV_SCL   = 0.5;
    const float GRAIN_TIME_SCL = 12.0;
    const float GRAIN_STR      = 0.003;
    const float GAMMA          = 0.78;

    const vec3 SKY_TOP_PREDAWN  = vec3(0.38, 0.40, 0.64);
    const vec3 SKY_TOP_DAWN     = vec3(0.42, 0.60, 0.90);
    const vec3 SKY_TOP_DAY      = vec3(0.04, 0.22, 0.62);
    const vec3 SKY_TOP_DUSK     = vec3(0.14, 0.04, 0.26);
    const vec3 SKY_TOP_STORM    = vec3(0.04, 0.05, 0.09);
    const vec3 SKY_TOP_NIGHT    = vec3(0.01, 0.01, 0.05);

    const vec3 SKY_HOR_PREDAWN  = vec3(0.70, 0.52, 0.64);
    const vec3 SKY_HOR_DAWN     = vec3(0.98, 0.50, 0.12);
    const vec3 SKY_HOR_DAY      = vec3(0.50, 0.68, 0.92);
    const vec3 SKY_HOR_DUSK     = vec3(0.98, 0.22, 0.02);
    const vec3 SKY_HOR_STORM    = vec3(0.15, 0.17, 0.23);
    const vec3 SKY_HOR_NIGHT    = vec3(0.02, 0.02, 0.06);

    const vec3 SUN_COL_PREDAWN  = vec3(0.90, 0.55, 0.62);
    const vec3 SUN_COL_DAWN     = vec3(1.00, 0.88, 0.35);
    const vec3 SUN_COL_DAY      = vec3(1.00, 0.96, 0.80);
    const vec3 SUN_COL_DUSK     = vec3(1.00, 0.28, 0.04);
    const vec3 SUN_COL_STORM    = vec3(0.26, 0.28, 0.34);
    const vec3 SUN_COL_NIGHT    = vec3(0.72, 0.78, 0.98);

    const vec3 SEA_BASE_PREDAWN = vec3(0.02, 0.02, 0.06);
    const vec3 SEA_BASE_DAWN    = vec3(0.08, 0.04, 0.02);
    const vec3 SEA_BASE_DAY     = vec3(0.02, 0.10, 0.26);
    const vec3 SEA_BASE_DUSK    = vec3(0.09, 0.05, 0.03);
    const vec3 SEA_BASE_STORM   = vec3(0.03, 0.04, 0.06);
    const vec3 SEA_BASE_NIGHT   = vec3(0.01, 0.01, 0.04);

    const vec3 SEA_WATER_PREDAWN = vec3(0.25, 0.28, 0.54);
    const vec3 SEA_WATER_DAWN    = vec3(0.82, 0.55, 0.32);
    const vec3 SEA_WATER_DAY     = vec3(0.42, 0.82, 0.88);
    const vec3 SEA_WATER_DUSK    = vec3(0.32, 0.18, 0.08);
    const vec3 SEA_WATER_STORM   = vec3(0.48, 0.54, 0.60);
    const vec3 SEA_WATER_NIGHT   = vec3(0.20, 0.32, 0.62);

    const vec3 FOG_COL_PREDAWN  = vec3(0.60, 0.46, 0.58);
    const vec3 FOG_COL_DAWN     = vec3(0.92, 0.65, 0.45);
    const vec3 FOG_COL_DAY      = vec3(0.60, 0.76, 0.94);
    const vec3 FOG_COL_DUSK     = vec3(0.30, 0.10, 0.06);
    const vec3 FOG_COL_STORM    = vec3(0.12, 0.14, 0.18);
    const vec3 FOG_COL_NIGHT    = vec3(0.01, 0.01, 0.04);

    const float SEA_H_PREDAWN = 0.42;
    const float SEA_H_DAWN  = 0.62;
    const float SEA_H_DAY   = 0.48;
    const float SEA_H_DUSK  = 0.72;
    const float SEA_H_NIGHT = 0.48;
    const float SEA_H_STORM = 1.35;
    const float SEA_H_STORM_EXTRA = 0.25;

    const float SEA_CH_PREDAWN = 0.68;
    const float SEA_CH_DAWN  = 1.00;
    const float SEA_CH_DAY   = 0.75;
    const float SEA_CH_DUSK  = 1.25;
    const float SEA_CH_NIGHT = 0.75;
    const float SEA_CH_STORM = 2.80;

    const float SEA_SPD_PREDAWN = 0.48;
    const float SEA_SPD_DAWN  = 0.80;
    const float SEA_SPD_DAY   = 0.65;
    const float SEA_SPD_DUSK  = 0.90;
    const float SEA_SPD_NIGHT = 0.55;
    const float SEA_SPD_STORM = 1.40;

    const float FOG_DEN_PREDAWN = 0.010;
    const float FOG_DEN_DAWN  = 0.012;
    const float FOG_DEN_DAY   = 0.010;
    const float FOG_DEN_DUSK  = 0.014;
    const float FOG_DEN_NIGHT = 0.028;
    const float FOG_DEN_STORM = 0.046;

    const float MOON_AMT_PREDAWN = 0.62;
    const float MOON_AMT_DAWN  = 0.10;
    const float MOON_AMT_DAY   = 0.00;
    const float MOON_AMT_DUSK  = 0.00;
    const float MOON_AMT_NIGHT = 0.80;
    const float MOON_AMT_STORM = 0.10;

    float sat(float x) { return clamp(x, 0.0, 1.0); }

    float smoother(float x) {
      x = sat(x);
      return x*x*x * (x*(x*6.0 - 15.0) + 10.0);
    }

    vec3 sCol(vec3 c0, vec3 c1, vec3 c2, vec3 c3, vec3 c4, vec3 c5) {
      int si = int(uSc);
      vec3 a = c0, b = c1;
      if      (si == 1) { a = c1; b = c2; }
      else if (si == 2) { a = c2; b = c3; }
      else if (si == 3) { a = c3; b = c4; }
      else if (si == 4) { a = c4; b = c5; }
      return mix(a, b, uBl);
    }

    float sF(float c0, float c1, float c2, float c3, float c4, float c5) {
      int si = int(uSc);
      float a = c0, b = c1;
      if      (si == 1) { a = c1; b = c2; }
      else if (si == 2) { a = c2; b = c3; }
      else if (si == 3) { a = c3; b = c4; }
      else if (si == 4) { a = c4; b = c5; }
      return mix(a, b, uBl);
    }

    float hash(vec2 p) {
      return fract(sin(dot(p, HASH_DOT)) * HASH_SCALE);
    }

    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f*f * (3.0 - 2.0*f);
      float a = hash(i),              b = hash(i + vec2(1,0));
      float c = hash(i + vec2(0,1)),  d = hash(i + vec2(1,1));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float snoise(vec2 p) { return noise(p) * 2.0 - 1.0; }

    float sea_octave(vec2 uv, float choppy) {
      uv += snoise(uv);
      vec2 wv  = 1.0 - abs(sin(uv));
      vec2 swv = abs(cos(uv));
      wv = mix(wv, swv, wv);
      return pow(1.0 - pow(wv.x * wv.y, SEA_OCT_POWER), choppy);
    }

    float seaMap(vec3 p, float seaH, float ch, float seaT) {
      float freq = SEA_FREQ_BASE, amp = seaH, choppy = ch;
      vec2  uv   = p.xz; uv.x *= SEA_UV_X_SCALE;
      float d, h = 0.0;
      for (int i = 0; i < SEA_OCTAVES_GEO; i++) {
        d    = sea_octave((uv + seaT) * freq, choppy);
        d   += sea_octave((uv - seaT) * freq, choppy);
        h   += d * amp;
        uv  *= SEA_OCT_M;
        freq *= SEA_FREQ_MUL;
        amp  *= SEA_AMP_MUL;
        choppy = mix(choppy, 1.0, SEA_CHOPPY_BLEND);
      }
      return p.y - h;
    }

    float seaMapFine(vec3 p, float seaH, float ch, float seaT) {
      float freq = SEA_FREQ_BASE, amp = seaH, choppy = ch;
      vec2  uv   = p.xz; uv.x *= SEA_UV_X_SCALE;
      float d, h = 0.0;
      for (int i = 0; i < SEA_OCTAVES_FRAG; i++) {
        d    = sea_octave((uv + seaT) * freq, choppy);
        d   += sea_octave((uv - seaT) * freq, choppy);
        h   += d * amp;
        uv  *= SEA_OCT_M;
        freq *= SEA_FREQ_MUL;
        amp  *= SEA_AMP_MUL;
        choppy = mix(choppy, 1.0, SEA_CHOPPY_BLEND);
      }
      return p.y - h;
    }

    float seaTrace(vec3 ori, vec3 dir, out vec3 p, float seaH, float ch, float seaT) {
      float tm = 0.0, tx = SEA_TRACE_FAR;
      float hx = seaMap(ori + dir * tx, seaH, ch, seaT);
      if (hx > 0.0) { p = ori + dir * tx; return tx; }
      float hm = seaMap(ori, seaH, ch, seaT);
      float tmid = 0.0;
      for (int i = 0; i < SEA_TRACE_STEPS; i++) {
        tmid = mix(tm, tx, hm / (hm - hx));
        p    = ori + dir * tmid;
        float hmid = seaMap(p, seaH, ch, seaT);
        if (hmid < 0.0) { tx = tmid; hx = hmid; }
        else            { tm = tmid; hm = hmid; }
      }
      return tmid;
    }

    vec3 seaNormal(vec3 p, float eps, float seaH, float ch, float seaT) {
      vec3 n;
      n.y = seaMapFine(p, seaH, ch, seaT);
      n.x = seaMapFine(vec3(p.x + eps, p.y, p.z), seaH, ch, seaT) - n.y;
      n.z = seaMapFine(vec3(p.x, p.y, p.z + eps), seaH, ch, seaT) - n.y;
      n.y = eps;
      return normalize(n);
    }

    void main() {
      vec2  uv = (gl_FragCoord.xy - uR * 0.5) / uR.y;
      float s  = smoother(uS);

      float storm = smoothstep(STORM_FADE_LO, STORM_FADE_HI, s);
      float night = smoothstep(NIGHT_FADE_LO, NIGHT_FADE_HI, s);

      float seaH  = sF(SEA_H_DAWN, SEA_H_DAY, SEA_H_DUSK, SEA_H_STORM, SEA_H_NIGHT, SEA_H_PREDAWN)
                   + storm * SEA_H_STORM_EXTRA;
      float seaCh = sF(SEA_CH_DAWN, SEA_CH_DAY, SEA_CH_DUSK, SEA_CH_STORM, SEA_CH_NIGHT, SEA_CH_PREDAWN);
      float seaT  = uT * sF(SEA_SPD_DAWN, SEA_SPD_DAY, SEA_SPD_DUSK, SEA_SPD_STORM, SEA_SPD_NIGHT, SEA_SPD_PREDAWN);

      float ltSlot  = floor(uT * LT_RATE);
      float ltRand  = hash(vec2(ltSlot, 17.31));
      float ltPhase = fract(uT * LT_RATE);
      float ltFire  = step(1.0 - LT_PROB, ltRand);
      float ltRand2 = hash(vec2(ltSlot, 5.77));
      float ltPhase2 = clamp(ltPhase - 0.12, 0.0, 1.0);
      float ltFire2  = step(1.0 - LT_PROB * 0.5, ltRand2);
      float ltFlash = (ltFire  * exp(-ltPhase  * LT_DECAY)
                    + ltFire2 * exp(-ltPhase2 * LT_DECAY) * 0.55) * storm;

      vec3 skyTop   = sCol(SKY_TOP_DAWN,   SKY_TOP_DAY,   SKY_TOP_DUSK,   SKY_TOP_STORM,   SKY_TOP_NIGHT,   SKY_TOP_PREDAWN);
      vec3 skyHori  = sCol(SKY_HOR_DAWN,   SKY_HOR_DAY,   SKY_HOR_DUSK,   SKY_HOR_STORM,   SKY_HOR_NIGHT,   SKY_HOR_PREDAWN);
      vec3 sunCol   = sCol(SUN_COL_DAWN,   SUN_COL_DAY,   SUN_COL_DUSK,   SUN_COL_STORM,   SUN_COL_NIGHT,   SUN_COL_PREDAWN);
      vec3 seaBase  = sCol(SEA_BASE_DAWN,  SEA_BASE_DAY,  SEA_BASE_DUSK,  SEA_BASE_STORM,  SEA_BASE_NIGHT,  SEA_BASE_PREDAWN);
      vec3 seaWater = sCol(SEA_WATER_DAWN, SEA_WATER_DAY, SEA_WATER_DUSK, SEA_WATER_STORM, SEA_WATER_NIGHT, SEA_WATER_PREDAWN);
      vec3 fogCol   = sCol(FOG_COL_DAWN,   FOG_COL_DAY,   FOG_COL_DUSK,   FOG_COL_STORM,   FOG_COL_NIGHT,   FOG_COL_PREDAWN);
      float fogDen  = sF(FOG_DEN_DAWN, FOG_DEN_DAY, FOG_DEN_DUSK, FOG_DEN_STORM, FOG_DEN_NIGHT, FOG_DEN_PREDAWN);

      if (int(uSc) == 1) {
        float t  = uBl;
        float d5 = t * t * t * t * t;
        sunCol   = mix(SUN_COL_DAY,      SUN_COL_DUSK,   d5);
        seaWater = mix(SEA_WATER_DAY,    SEA_WATER_DUSK, d5);
        seaBase  = mix(SEA_BASE_DAY,     SEA_BASE_DUSK,  d5);
        fogCol   = mix(FOG_COL_DAY,      FOG_COL_DUSK,   d5);
        fogDen   = mix(FOG_DEN_DAY,      FOG_DEN_DUSK,   d5);
      }

      float sunProgress = clamp(s / SUN_ARC_END, 0.0, 1.0);
      float sunAngle    = sunProgress * PI;
      vec3  sunDir  = normalize(vec3(cos(sunAngle) * SUN_ARC_X,
                                      sin(sunAngle) * SUN_ARC_Y_SCALE + SUN_ARC_Y_OFFSET,
                                      -1.0));
      vec3  moonDir = normalize(MOON_DIR_RAW);
      float moonAmt = sF(MOON_AMT_DAWN, MOON_AMT_DAY, MOON_AMT_DUSK, MOON_AMT_STORM, MOON_AMT_NIGHT, MOON_AMT_PREDAWN);
      float sunAbove = step(0.0, sunDir.y);
      float sunGlow  = smoothstep(SUN_GLOW_LO, SUN_GLOW_HI, sunDir.y);

      vec3 ori = vec3(0.0, mix(CAM_HEIGHT_START, CAM_HEIGHT_END, s), uT * CAM_DRIFT_SPEED);
      vec3 rd  = normalize(vec3(uv.x, uv.y - CAM_PITCH, CAM_FOCAL));
      rd.z    += length(uv) * CAM_BARREL;
      rd       = normalize(rd);

      vec3 skyCol;
      {
        float elev = clamp(rd.y, 0.0, 1.0);
        vec3 skyTopFinal  = skyTop;
        vec3 skyHoriFinal = skyHori;
        if (int(uSc) == 1) {
          float t = uBl;
          float db = t * t * t * t * t;
          skyTopFinal  = mix(SKY_TOP_DAY,     SKY_TOP_DUSK,   db);
          skyHoriFinal = mix(SKY_HOR_DAY,     SKY_HOR_DUSK,   db * db);
        }
        if (int(uSc) == 0) {
          float db = uBl * uBl;
          skyTopFinal  = mix(SKY_TOP_DAWN,    SKY_TOP_DAY,    db);
          skyHoriFinal = mix(SKY_HOR_DAWN,    SKY_HOR_DAY,    uBl);
        }

        float gradExp = SKY_GRAD_EXP;
        if (int(uSc) == 2) gradExp = 0.22;
        if (int(uSc) == 1) {
          float db = uBl * uBl * uBl * uBl * uBl;
          gradExp = mix(SKY_GRAD_EXP, 0.22, db);
        }

        skyCol = mix(skyHoriFinal, skyTopFinal, pow(elev, gradExp));

        if (int(uSc) == 2 || (int(uSc) == 1 && uBl > 0.6)) {
          float duskAmt = (int(uSc) == 2) ? 1.0 : (uBl - 0.6) / 0.4;
          float midBand = exp(-pow((elev - 0.12) / 0.09, 2.0));
          vec3  crimson = vec3(0.78, 0.10, 0.04);
          skyCol = mix(skyCol, crimson, midBand * 0.55 * duskAmt);
        }

        float cn1    = noise(vec2(rd.x * CLOUD_FREQ_A + rd.y * 3.0, uT * CLOUD_TIME_A));
        float cn2    = noise(vec2(rd.x * CLOUD_FREQ_B - rd.y * 4.0, uT * CLOUD_TIME_B));
        float clouds = smoothstep(CLOUD_THRESH_LO, CLOUD_THRESH_HI,
                                  cn1 * CLOUD_BLEND_A + cn2 * CLOUD_BLEND_B);
        clouds *= smoothstep(CLOUD_HOR_LO, CLOUD_HOR_HI, rd.y)
               * (CLOUD_AMT_BASE + storm * CLOUD_AMT_STORM);
        vec3 cloudC  = mix(CLOUD_COL_CLEAR, CLOUD_COL_STORM, storm);
        skyCol = mix(skyCol, mix(skyCol * CLOUD_DARKEN, cloudC, CLOUD_MIX), clouds);

        float sd = max(dot(rd, sunDir), 0.0);
        skyCol += sunCol * pow(sd, SUN_HALO_EXP_A) * SUN_HALO_SCL_A * sunGlow;
        skyCol += sunCol * pow(sd, SUN_HALO_EXP_B) * SUN_HALO_SCL_B * sunGlow;
        skyCol += sunCol * pow(sd, SUN_HALO_EXP_C) * SUN_HALO_SCL_C * sunGlow;
        skyCol += sunCol * pow(sd, SUN_HALO_EXP_D) * SUN_HALO_SCL_D * sunGlow;
        skyCol += sunCol * smoothstep(SUN_DISK_LO, SUN_DISK_HI, dot(rd, sunDir))
                         * SUN_DISK_SCL * sunGlow;
        skyCol += sunCol * exp(-abs(rd.y) * SUN_HORIZON_FALL) * SUN_HORIZON_SCL * sunGlow;

        if (moonAmt > MOON_THRESHOLD) {
          float md = max(dot(rd, moonDir), 0.0);
          skyCol += MOON_COL_DISK   * smoothstep(MOON_DISK_LO, MOON_DISK_HI, dot(rd, moonDir))
                                    * MOON_DISK_SCL * moonAmt;
          skyCol += MOON_COL_CORONA * pow(md, MOON_CORONA_EXP) * MOON_CORONA_SCL * moonAmt;
          skyCol += MOON_COL_HALO1  * pow(md, MOON_HALO1_EXP)  * MOON_HALO1_SCL  * moonAmt;
          skyCol += MOON_COL_HALO2  * pow(md, MOON_HALO2_EXP)  * MOON_HALO2_SCL  * moonAmt;
        }

        float predawnStars = smoothstep(0.833, 0.916, s);
        float starVis = max(night, predawnStars);
        if (starVis > NIGHT_STARS_THRESHOLD) {
          float starAngle = uT * 0.008;
          float cT = cos(starAngle), sT = sin(starAngle);
          vec3 srd = vec3(mat2(cT,-sT,sT,cT) * rd.xy, rd.z);
          float sn  = hash(srd.xy * 300.0 + vec2(srd.z * 300.0));
          float sBright = pow(clamp(sn - 0.9994, 0.0, 1.0) * 1667.0, 1.6);
          float sMedium = pow(clamp(sn - 0.998,  0.0, 1.0) *  500.0, 2.0) * 0.30;
          float sFaint  = pow(clamp(sn - 0.993,  0.0, 1.0) *  143.0, 2.0) * 0.07;
          float stars = sBright + sMedium + sFaint;
          float scintSpeed = 0.30 + sn * 0.60;
          stars *= 0.92 + 0.08 * sin(uT * scintSpeed + sn * 19.7);
          float starMask = smoothstep(STAR_HOR_LO, STAR_HOR_HI, rd.y)
                         * (1.0 - storm * STAR_STORM_SUPP);
          skyCol += vec3(stars) * starMask * starVis * STAR_NIGHT_SCL;
        }

        skyCol += LT_COL_SHEET * ltFlash * LT_SHEET_BRIGHT;

        float hzMist = exp(-abs(rd.y) * mix(HZ_MIST_CLEAR, HZ_MIST_STORM, storm));
        skyCol += fogCol * hzMist * (HZ_MIST_SCL + storm * HZ_MIST_STORM_ADD);
        skyCol  = mix(skyCol, skyCol * STORM_SKY_TINT, storm * STORM_SKY_TINT_AMT);
      }

      float seaMix = pow(smoothstep(0.0, SEA_HORIZON_BLEND, rd.y), SEA_HORIZON_EXP);
      vec3  col;

      if (seaMix > SEA_MIX_THRESHOLD) {
        vec3 p;
        seaTrace(ori, rd, p, seaH, seaCh, seaT);
        vec3  dist   = p - ori;
        float eps    = dot(dist, dist) * SEA_NORMAL_EPS_K / uR.x;
        vec3  n      = seaNormal(p, eps, seaH, seaCh, seaT);
        float fresnel = pow(1.0 - max(dot(n, -rd), 0.0), FRESNEL_EXP) * FRESNEL_SCL;

        vec3  reflDir = reflect(rd, n);
        float rElev   = clamp(reflDir.y, 0.0, 1.0);
        vec3  reflSky = mix(skyHori, skyTop, pow(rElev, SKY_GRAD_EXP));

        float rSun = max(dot(reflDir, sunDir), 0.0);
        reflSky += sunCol * pow(rSun, REFL_SUN_EXP_A) * REFL_SUN_SCL_A * sunGlow;
        reflSky += sunCol * pow(rSun, REFL_SUN_EXP_B) * REFL_SUN_SCL_B * sunGlow;

        if (moonAmt > MOON_THRESHOLD) {
          float rMoon = max(dot(reflDir, moonDir), 0.0);
          reflSky += REFL_MOON_COL_A * pow(rMoon, REFL_MOON_EXP_A) * REFL_MOON_SCL_A * moonAmt;
          reflSky += REFL_MOON_COL_B * pow(rMoon, REFL_MOON_EXP_B) * REFL_MOON_SCL_B * moonAmt;
          reflSky += REFL_MOON_COL_C * pow(rMoon, REFL_MOON_EXP_C) * REFL_MOON_SCL_C * moonAmt;
        }

        float diff      = pow(dot(n, sunDir) * DIFF_WRAP + DIFF_LIFT, DIFF_EXP) * sunGlow;
        vec3  refracted = seaBase + diff * seaWater * DIFF_WATER_SCL;
        vec3  waterCol  = mix(refracted, reflSky, fresnel);

        float atten = max(1.0 - dot(dist, dist) * SSS_ATTEN_K, 0.0);
        waterCol   += seaWater * (p.y - seaH) * SSS_SCL * atten;

        float specNrm = (SPEC_EXP + 8.0) / (PI * 8.0);
        float spec    = pow(max(dot(reflect(-sunDir, n), -rd), 0.0), SPEC_EXP) * specNrm;
        waterCol     += sunCol * spec * sunAbove;

        float glitter = noise(p.xz * GLITTER_UV_SCL + vec2(uT * GLITTER_TIME_U, uT * GLITTER_TIME_V));
        waterCol += sunCol * smoothstep(GLITTER_THRESH, 1.0, glitter) * GLITTER_SCL * sunGlow * sunAbove;

        if (moonAmt > MOON_THRESHOLD) {
          waterCol += MSPEC_COL_A * pow(max(dot(reflect(-moonDir,n),-rd),0.0), MSPEC_EXP_A) * MSPEC_SCL_A * moonAmt;
          waterCol += MSPEC_COL_B * pow(max(dot(reflect(-moonDir,n),-rd),0.0), MSPEC_EXP_B) * MSPEC_SCL_B * moonAmt;
        }

        waterCol += LT_COL_SHEET * ltFlash * LT_WATER_BRIGHT;
        waterCol = mix(waterCol, fogCol, 1.0 - exp(-length(dist) * fogDen * FOG_SCALE));

        col = mix(skyCol, waterCol, seaMix);
      } else {
        col = skyCol;
      }

      col  = mix(fogCol, col, smoothstep(HOR_EDGE_LO, HOR_EDGE_HI, rd.y) * HOR_BLEND
               + (1.0 - HOR_BLEND));
      col += (hash(gl_FragCoord.xy * GRAIN_UV_SCL + floor(uT * GRAIN_TIME_SCL)) - 0.5)
           * GRAIN_STR;
      gl_FragColor = vec4(clamp(pow(col, vec3(GAMMA)), 0.0, 1.0), 1.0);
    }
    `;

    const mkShader = (context, type, src) => {
        const s = context.createShader(type);
        context.shaderSource(s, src);
        context.compileShader(s);
        if (!context.getShaderParameter(s, context.COMPILE_STATUS)) {
            console.error(context.getShaderInfoLog(s));
            context.deleteShader(s);
            return null;
        }
        return s;
    };

    const vert = mkShader(gl, gl.VERTEX_SHADER, VS);
    const frag = mkShader(gl, gl.FRAGMENT_SHADER, FS);
    const prog = gl.createProgram();
    gl.attachShader(prog, vert);
    gl.attachShader(prog, frag);
    gl.linkProgram(prog);

    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        console.error(gl.getProgramInfoLog(prog));
        return;
    }

    gl.useProgram(prog);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const ap = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(ap);
    gl.vertexAttribPointer(ap, 2, gl.FLOAT, false, 0, 0);

    const uR = gl.getUniformLocation(prog, "uR");
    const uTi = gl.getUniformLocation(prog, "uT");
    const uScroll = gl.getUniformLocation(prog, "uS");
    const uScene = gl.getUniformLocation(prog, "uSc");
    const uBlend = gl.getUniformLocation(prog, "uBl");

    const SCENE_META = [
        { id: 0, code: "DAWN", label: "Hora Pico Matutina", progress: 0.02 },
        { id: 1, code: "MIDDAY", label: "Flujo Intercampus", progress: 0.22 },
        { id: 2, code: "DUSK", label: "Retorno Vespertino", progress: 0.42 },
        { id: 3, code: "STORM", label: "Contingencia Vial", progress: 0.60 },
        { id: 4, code: "NIGHT", label: "Rutas Nocturnas", progress: 0.80 },
        { id: 5, code: "PRE-DAWN", label: "Inicio de Operación", progress: 0.96 }
    ];

    const N = SCENE_META.length;
    const MAX_DPR = 1.35;
    let qualityScale = 0.95;
    let baseSceneProgress = 0.22; // Inicia en MIDDAY para máxima claridad institucional
    let manualOverride = false;
    let tgt = baseSceneProgress;
    let smooth = baseSceneProgress;
    let resizeRAF = 0;

    const computeTargetProgress = () => {
        if (manualOverride) return;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        // Desplazamiento sutil dentro de la atmósfera activa según el scroll de lectura
        tgt = Math.min(0.98, Math.max(0.0, baseSceneProgress + scrollRatio * 0.14));
    };

    const resize = () => {
        resizeRAF = 0;
        const cssW = window.innerWidth;
        const cssH = window.innerHeight;
        if (!cssW || !cssH) return;
        const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
        const scale = dpr * qualityScale;
        const pixelW = Math.max(1, Math.round(cssW * scale));
        const pixelH = Math.max(1, Math.round(cssH * scale));
        if (canvas.width !== pixelW || canvas.height !== pixelH) {
            canvas.width = pixelW;
            canvas.height = pixelH;
            gl.viewport(0, 0, pixelW, pixelH);
            gl.uniform2f(uR, pixelW, pixelH);
        }
        computeTargetProgress();
    };

    window.addEventListener("resize", () => {
        if (!resizeRAF) resizeRAF = requestAnimationFrame(resize);
    }, { passive: true });
    window.addEventListener("scroll", computeTargetProgress, { passive: true });
    resize();

    const updateHUD = (s) => {
        const si = Math.min(N - 1, Math.floor(s * N));
        const sceneEl = document.getElementById("scene_name");
        const pctEl = document.getElementById("hud_pct");
        const fillEl = document.getElementById("prog_fill");
        const p = Math.round(s * 100);

        if (sceneEl) sceneEl.textContent = `${SCENE_META[si].code} — ${SCENE_META[si].label}`;
        if (pctEl) pctEl.textContent = `${String(p).padStart(3, "0")}%`;
        if (fillEl) fillEl.style.width = `${p}%`;

        document.querySelectorAll(".scene-pill-btn").forEach((btn, idx) => {
            btn.classList.toggle("active", idx === si);
        });
    };

    // API pública para cambiar la escena desde la navegación de páginas o botones del HUD
    window.OceanSceneController = {
        setSceneByIndex: function (index, lockManual = true) {
            const item = SCENE_META[index] || SCENE_META[1];
            manualOverride = lockManual;
            baseSceneProgress = item.progress;
            tgt = item.progress;
            updateHUD(tgt);
        },
        setSceneForPage: function (pageId) {
            manualOverride = false;
            const map = {
                "indice": 1,     // MIDDAY — Flujo Intercampus
                "parcial-1": 0,  // DAWN   — Hora Pico Matutina
                "parcial-2": 2,  // DUSK   — Retorno Vespertino
                "parcial-3": 4   // NIGHT  — Rutas Nocturnas
            };
            const idx = map[pageId] !== undefined ? map[pageId] : 1;
            baseSceneProgress = SCENE_META[idx].progress;
            computeTargetProgress();
            updateHUD(tgt);
        }
    };

    // =========================================================================
    // PARTE 2: LENTE LOCALIZADO LIQUID GLASS PRO (WebGL Metaballs en el Hero)
    // =========================================================================
    const lensCanvas = document.getElementById("liquid_lens_canvas");
    const heroStage = document.getElementById("hero-stage");
    let lensGL = null;
    let lensProg = null;
    let lensUniforms = {};
    const BUBBLE_COUNT = 8;
    const bubbles = new Float32Array(BUBBLE_COUNT * 4);
    const p0 = { x: 0, y: 0 }, p1 = { x: 0, y: 0 }, p2 = { x: 0, y: 0 };
    let lensHover = 0;
    let lensHoverTarget = 0;
    let clickCount = 0;
    let lastClickTime = 0;

    if (lensCanvas && heroStage) {
        lensGL = lensCanvas.getContext("webgl", { alpha: true, antialias: true });
        if (lensGL) {
            const LENS_FS = `
            precision highp float;
            uniform vec2 uRes;
            uniform vec2 uMouse;
            uniform float uTime;
            uniform float uClickTime;
            uniform float uHover;
            uniform int uShape;
            uniform vec4 uBubbles[8];

            const float SPHERE_R = 0.135;
            const float BUBBLE_SMOOTH = 0.032;

            float smin(float a, float b, float k) {
                float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
                return mix(b, a, h) - k * h * (1.0 - h);
            }

            mat2 rot(float t) {
                float c = cos(t), s = sin(t);
                return mat2(c, -s, s, c);
            }

            float sdSphere(vec3 p, float r) { return length(p) - r; }
            float sdBox(vec3 p, vec3 b, float r) {
                vec3 q = abs(p) - b + r;
                return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
            }
            float sdRing(vec3 p, vec2 r) {
                float s = length(p.xy) - r.x;
                return length(vec2(s, p.z)) - r.y;
            }

            float map(vec3 p, vec3 c) {
                vec3 q = p - c;
                float tt = uClickTime * 5.0;
                float bounce = exp(-tt) * sin(tt) * 3.5 + (1.0 - exp(-tt));
                float s = clamp(bounce * 0.5 + 0.5, 0.65, 1.35);
                q /= s;

                vec3 sp = q;
                sp.y += sin(sp.z * 22.0 + uTime * 4.5) * 0.008;
                sp.xy *= rot(uTime * 0.9);
                sp.xz *= rot(uTime * 0.7);

                float d;
                if (uShape == 0) {
                    d = sdSphere(sp, SPHERE_R);
                } else if (uShape == 1) {
                    d = sdBox(sp, vec3(SPHERE_R * 0.78), 0.018);
                } else {
                    d = sdRing(sp, vec2(SPHERE_R * 1.05, 0.022));
                }

                for (int i = 0; i < 8; i++) {
                    vec4 b = uBubbles[i];
                    d = smin(d, sdSphere(q - b.xyz, max(b.w, 0.001)), BUBBLE_SMOOTH);
                }
                return d * s;
            }

            vec3 calcNormal(vec3 p, vec3 c) {
                vec2 e = vec2(0.0015, 0.0);
                return normalize(vec3(
                    map(p + e.xyy, c) - map(p - e.xyy, c),
                    map(p + e.yxy, c) - map(p - e.yxy, c),
                    map(p + e.yyx, c) - map(p - e.yyx, c)
                ));
            }

            vec3 spectrum(float x) {
                return clamp(vec3(
                    1.5 - abs(4.0 * x - 1.0),
                    1.5 - abs(4.0 * x - 2.0),
                    1.5 - abs(4.0 * x - 3.0)
                ), 0.0, 1.0);
            }

            void main() {
                if (uHover < 0.01) {
                    gl_FragColor = vec4(0.0);
                    return;
                }
                vec2 uv = gl_FragCoord.xy / uRes;
                float aspect = uRes.y / max(uRes.x, 1.0);
                vec2 p = (uv - 0.5) * vec2(1.0, aspect);
                vec2 mp = (uMouse / uRes - 0.5) * vec2(1.0, aspect);

                vec3 ro = vec3(0.0, 0.0, -2.0);
                vec3 rd = normalize(vec3(p, 2.0));
                vec3 c = vec3(mp, 0.0);

                float t = 0.0;
                bool hit = false;
                vec3 pos;
                for (int i = 0; i < 28; i++) {
                    pos = ro + rd * t;
                    float d = map(pos, c);
                    if (d < 0.002) { hit = true; break; }
                    if (t > 4.0) break;
                    t += d;
                }

                if (hit) {
                    vec3 n = calcNormal(pos, c);
                    float NdotR = max(dot(n, -rd), 0.0);
                    float fres = pow(1.0 - NdotR, 3.5);
                    vec3 irid = spectrum(fract(NdotR * 1.4 + uTime * 0.15));
                    vec3 glassCol = mix(vec3(0.88, 0.98, 0.95), irid, 0.35);

                    vec3 ld = normalize(vec3(0.5, 0.8, -0.5));
                    float spec = pow(max(dot(reflect(-ld, n), -rd), 0.0), 90.0);

                    vec3 col = glassCol * (0.45 + fres * 0.85) + vec3(spec * 1.8);
                    float alpha = clamp((0.18 + fres * 0.55 + spec * 0.7) * uHover, 0.0, 0.75);
                    gl_FragColor = vec4(col, alpha);
                } else {
                    gl_FragColor = vec4(0.0);
                }
            }
            `;

            const lVert = mkShader(lensGL, lensGL.VERTEX_SHADER, VS);
            const lFrag = mkShader(lensGL, lensGL.FRAGMENT_SHADER, LENS_FS);
            lensProg = lensGL.createProgram();
            lensGL.attachShader(lensProg, lVert);
            lensGL.attachShader(lensProg, lFrag);
            lensGL.linkProgram(lensProg);

            if (lensGL.getProgramParameter(lensProg, lensGL.LINK_STATUS)) {
                lensGL.useProgram(lensProg);
                const lBuf = lensGL.createBuffer();
                lensGL.bindBuffer(lensGL.ARRAY_BUFFER, lBuf);
                lensGL.bufferData(lensGL.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), lensGL.STATIC_DRAW);
                const lAp = lensGL.getAttribLocation(lensProg, "a");
                lensGL.enableVertexAttribArray(lAp);
                lensGL.vertexAttribPointer(lAp, 2, lensGL.FLOAT, false, 0, 0);

                lensUniforms = {
                    uRes: lensGL.getUniformLocation(lensProg, "uRes"),
                    uMouse: lensGL.getUniformLocation(lensProg, "uMouse"),
                    uTime: lensGL.getUniformLocation(lensProg, "uTime"),
                    uClickTime: lensGL.getUniformLocation(lensProg, "uClickTime"),
                    uHover: lensGL.getUniformLocation(lensProg, "uHover"),
                    uShape: lensGL.getUniformLocation(lensProg, "uShape"),
                    uBubbles: lensGL.getUniformLocation(lensProg, "uBubbles[0]")
                };

                const resizeLens = () => {
                    const rect = heroStage.getBoundingClientRect();
                    const w = Math.max(1, Math.round(rect.width * 0.75));
                    const h = Math.max(1, Math.round(rect.height * 0.75));
                    if (lensCanvas.width !== w || lensCanvas.height !== h) {
                        lensCanvas.width = w;
                        lensCanvas.height = h;
                        lensGL.viewport(0, 0, w, h);
                    }
                };
                resizeLens();
                window.addEventListener("resize", resizeLens, { passive: true });

                heroStage.addEventListener("pointerenter", () => {
                    lensHoverTarget = 1.0;
                }, { passive: true });

                heroStage.addEventListener("pointerleave", () => {
                    lensHoverTarget = 0.0;
                }, { passive: true });

                heroStage.addEventListener("pointermove", (e) => {
                    const rect = heroStage.getBoundingClientRect();
                    p0.x = (e.clientX - rect.left) * 0.75;
                    p0.y = (rect.height - (e.clientY - rect.top)) * 0.75;
                    lensHoverTarget = 1.0;
                }, { passive: true });

                heroStage.addEventListener("pointerdown", () => {
                    lastClickTime = performance.now() / 1000;
                    clickCount = (clickCount + 1) % 3;
                }, { passive: true });
            }
        }
    }

    // =========================================================================
    // BUCLE DE RENDERIZADO UNIFICADO (60 FPS CON CONTROL DE CALIDAD)
    // =========================================================================
    const t0 = performance.now();
    let lastNow = t0;
    const fract = (x) => x - Math.floor(x);
    const rot2d = (x, y, t) => {
        const c = Math.cos(t), s = Math.sin(t);
        return [x * c - y * s, x * s + y * c];
    };

    const frame = (now) => {
        requestAnimationFrame(frame);
        const dt = Math.min((now - lastNow) / 1000, 0.05);
        lastNow = now;
        const elapsed = (now - t0) / 1000;

        // 1. Actualizar Ocean Shader
        smooth += (tgt - smooth) * (1 - Math.exp(-dt * 6.5));
        const raw = smooth * (N - 1);
        const si = Math.min(Math.floor(raw), N - 2);
        const bl = raw - si;

        updateHUD(smooth);

        gl.useProgram(prog);
        gl.uniform1f(uTi, elapsed);
        gl.uniform1f(uScroll, smooth);
        gl.uniform1f(uScene, si);
        gl.uniform1f(uBlend, bl);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        // 2. Actualizar Lente Liquid Glass Pro en el Hero (solo si está activo)
        lensHover += (lensHoverTarget - lensHover) * 0.08;
        if (lensGL && lensProg && lensHover > 0.005) {
            p1.x += (p0.x - p1.x) * 0.08;
            p1.y += (p0.y - p1.y) * 0.08;
            p2.x += (p1.x - p2.x) * 0.08;
            p2.y += (p1.y - p2.y) * 0.08;

            for (let i = 0; i < BUBBLE_COUNT; i++) {
                const life = fract(elapsed * 0.65 + i / BUBBLE_COUNT);
                const orbitR = 0.135 * (0.3 + life * 0.75);
                const orbitAngle = elapsed * (0.8 + fract(i * 0.618) * 0.6) + i * 1.256;
                let bx = Math.cos(orbitAngle) * orbitR;
                let by = 0;
                let bz = Math.sin(orbitAngle) * orbitR;
                [bx, by] = rot2d(bx, by, i * 2.3);
                [by, bz] = rot2d(by, bz, i * 1.8);
                by += life * 0.09;
                const j = i * 4;
                bubbles[j] = bx;
                bubbles[j + 1] = by;
                bubbles[j + 2] = bz;
                bubbles[j + 3] = (0.025 + 0.035 * fract(i * 0.618)) * Math.sin(life * Math.PI);
            }

            lensGL.useProgram(lensProg);
            lensGL.uniform2f(lensUniforms.uRes, lensCanvas.width, lensCanvas.height);
            lensGL.uniform2f(lensUniforms.uMouse, p1.x, p1.y);
            lensGL.uniform1f(lensUniforms.uTime, elapsed);
            lensGL.uniform1f(lensUniforms.uClickTime, Math.max(0, elapsed - lastClickTime));
            lensGL.uniform1f(lensUniforms.uHover, lensHover);
            lensGL.uniform1i(lensUniforms.uShape, clickCount);
            lensGL.uniform4fv(lensUniforms.uBubbles, bubbles);
            lensGL.drawArrays(lensGL.TRIANGLE_STRIP, 0, 4);
        }
    };

    requestAnimationFrame(frame);
})();
