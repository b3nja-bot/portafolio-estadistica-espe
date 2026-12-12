let parcialActual = 1;

const datosParciales = {
  1: {
    titulo: "Primer parcial",
    descripcion: "Estadística descriptiva sobre movilidad y transporte universitario (n = 90 usuarios efectivos de N = 100 encuestados).",
    videos: [
      {
        titulo: "Video informativo — Temas Primer Parcial",
        descripcion: "Presentación grupal de los conceptos y estadígrafos descriptivos del primer parcial.",
        embed: "https://www.youtube.com/embed/hFeQ6I-r05A",
        url: "https://youtu.be/hFeQ6I-r05A"
      },
      {
        titulo: "Video educativo — Ejercicios Primer Parcial",
        descripcion: "Resolución explicada de tablas de frecuencias agrupadas y medidas estadísticas.",
        embed: "https://www.youtube.com/embed/2n95KK2AuXs",
        url: "https://youtu.be/2n95KK2AuXs"
      }
    ],
    integrantes: [
      {
        nombre: "Christian Benjamín López",
        variable: "Preguntas 8 y 9: Factor Económico (%) y Nivel de Recomendación",
        estado: "Disponible (4 recursos)",
        recursos: [
          { icono: "📄", titulo: "Informe individual", desc: "Análisis descriptivo completo (datos no agrupados y agrupados).", ver: "docs/individuales/benjamin_lopez/Trabajo_Individual_Lopez_Christian.pdf", descargar: "docs/individuales/benjamin_lopez/Trabajo_Individual_Lopez_Christian.pdf" },
          { icono: "📘", titulo: "Manual de Excel y Jamovi", desc: "Guía paso a paso de fórmulas y salidas en Jamovi.", ver: "docs/individuales/benjamin_lopez/Manual_Excel_Jamovi_Lopez_Christian.pdf", descargar: "docs/individuales/benjamin_lopez/Manual_Excel_Jamovi_Lopez_Christian.pdf" },
          { icono: "📈", titulo: "Archivo de Excel", desc: "Libro con tabulación y cálculos descriptivos P8 y P9.", descargar: "docs/individuales/benjamin_lopez/Trabajo_Individual_P8_P9_Lopez_Christian.xlsx" },
          { icono: "📉", titulo: "Base CSV para Jamovi", desc: "Datos individuales depurados listos para Jamovi.", descargar: "docs/individuales/benjamin_lopez/datos_jamovi_individual.csv" }
        ]
      },
      {
        nombre: "Esteban Cuichan",
        variable: "Pregunta 6: Elección del mismo medio de transporte (%)",
        estado: "Disponible (4 recursos)",
        recursos: [
          { icono: "📄", titulo: "Informe individual", desc: "Informe estadístico del primer parcial.", ver: "docs/individuales/esteban_cuichan/Parcial1_InformeIndv_Cuichan_Esteban_36256.pdf", descargar: "docs/individuales/esteban_cuichan/Parcial1_InformeIndv_Cuichan_Esteban_36256.docx" },
          { icono: "📘", titulo: "Manual de software", desc: "Manual de procedimientos en Excel y Jamovi.", ver: "docs/individuales/esteban_cuichan/Parcial1_ManualSoftware_Cuichan_Esteban_Pregunta6_36256.pdf", descargar: "docs/individuales/esteban_cuichan/Parcial1_ManualSoftware_Cuichan_Esteban_Pregunta6_36256.docx" },
          { icono: "📈", titulo: "Archivo de Excel", desc: "Hoja de cálculo de la Pregunta 6.", descargar: "docs/individuales/esteban_cuichan/Parcial1_EXCEL_Cuichan_Esteban_Pregunta6_36256.xlsx" },
          { icono: "📉", titulo: "Resultados de Jamovi", desc: "Archivo de proyecto Jamovi (.omv).", descargar: "docs/individuales/esteban_cuichan/Parcial1_JAMOVI_Cuichan_Esteban_36256.omv" }
        ]
      },
      {
        nombre: "Ian Escobar",
        variable: "Pregunta 3: Gasto semestral en transporte ($)",
        estado: "Disponible (3 recursos)",
        recursos: [
          { icono: "📄", titulo: "Informe individual", desc: "Trabajo individual del primer parcial.", ver: "docs/individuales/ian_escobar/Trabajo_Individual_Escobar_Ian.pdf", descargar: "docs/individuales/ian_escobar/Trabajo_Individual_Escobar_Ian.pdf" },
          { icono: "📘", titulo: "Manual de Excel y Jamovi", desc: "Guía de software aplicada a la Pregunta 3.", ver: "docs/individuales/ian_escobar/Manual_Excel_Jamovi_Escobar_Ian.pdf", descargar: "docs/individuales/ian_escobar/Manual_Excel_Jamovi_Escobar_Ian.pdf" },
          { icono: "📈", titulo: "Archivo de Excel", desc: "Libro de cálculos de la Pregunta 3.", descargar: "docs/individuales/ian_escobar/Trabajo_Individual_P3_Escobar_Ian.xlsx" }
        ]
      },
      {
        nombre: "Isaac Recalde",
        variable: "Pregunta 2: Frecuencia de uso semestral del transporte",
        estado: "Disponible (3 recursos)",
        recursos: [
          { icono: "📄", titulo: "Informe individual", desc: "Trabajo individual del primer parcial.", ver: "docs/individuales/isaac_recalde/TrabajoIndividual_IsaacRecalde.pdf", descargar: "docs/individuales/isaac_recalde/TrabajoIndividual_IsaacRecalde.pdf" },
          { icono: "📘", titulo: "Manual de Jamovi", desc: "Guía paso a paso en Jamovi.", ver: "docs/individuales/isaac_recalde/Manual_Jamovi_IsaacRecalde_2.pdf", descargar: "docs/individuales/isaac_recalde/Manual_Jamovi_IsaacRecalde_2.pdf" },
          { icono: "📈", titulo: "Archivo de Excel", desc: "Libro de cálculos de la Pregunta 2.", descargar: "docs/individuales/isaac_recalde/Isaac_Recalde_Pregunta2.xlsx" }
        ]
      },
      {
        nombre: "Jeremy Márquez",
        variable: "Pregunta 7: Nivel de satisfacción con el transporte (1–100)",
        estado: "Disponible (3 recursos)",
        recursos: [
          { icono: "📄", titulo: "Informe individual", desc: "Informe descriptivo de la Pregunta 7.", ver: "docs/individuales/jeremy_marquez/Trabajo_individual_Jeremy_Marquez.pdf", descargar: "docs/individuales/jeremy_marquez/Trabajo_individual_Jeremy_Marquez.docx" },
          { icono: "📘", titulo: "Manual de Excel y Jamovi", desc: "Guía de procedimientos en software.", ver: "docs/individuales/jeremy_marquez/Manual_EXCEL_JAMOVI_Jeremy_Marquez.pdf", descargar: "docs/individuales/jeremy_marquez/Manual_EXCEL_JAMOVI_Jeremy_Marquez.docx" },
          { icono: "📈", titulo: "Archivo de Excel", desc: "Libro de cálculos de satisfacción P7.", descargar: "docs/individuales/jeremy_marquez/Excel_satisfaccion_P7.xlsx" }
        ]
      }
    ]
  },
  2: {
    titulo: "Segundo parcial",
    descripcion: "Distribuciones de probabilidad (Fase 1) e inferencia estadística: tamaño de muestra, técnicas de muestreo, intervalos de confianza y pruebas de hipótesis (N = 100).",
    driveGeneral: "https://drive.google.com/drive/folders/1azbyh1LgMzoPaU4QiJADCSQ65Dbj0RkX?usp=sharing",
    videos: [
      {
        titulo: "Video informativo — Temas Segundo Parcial",
        descripcion: "Exposición grupal con organizador gráfico sobre tamaño de muestra, muestreo y pruebas de hipótesis.",
        embed: "https://www.youtube.com/embed/M7ddBiRW7os",
        url: "https://www.youtube.com/watch?v=M7ddBiRW7os"
      },
      {
        titulo: "Video educativo — Ejercicios Segundo Parcial",
        descripcion: "Resolución paso a paso de ejercicios aplicados sobre nuestra encuesta de movilidad.",
        embed: "https://www.youtube.com/embed/UViNMabCZVg",
        url: "https://www.youtube.com/watch?v=UViNMabCZVg"
      }
    ],
    integrantes: [
      {
        nombre: "Christian Benjamín López",
        variable: "Preguntas 8 y 9 (Inferencia y Distribuciones)",
        estado: "Disponible (Parte 1 y Parte 2 + Drive)",
        drive: "https://drive.google.com/drive/folders/1ACgHwPklsoXeeD-ZXImePIpPoiGj6l8i",
        recursos: [
          { icono: "📄", titulo: "Informe Individual (Parte 2 — Inferencia)", desc: "Resultados P1/Fase 1 y análisis inferencial completo (12 págs.).", ver: "docs/individuales/benjamin_lopez/Trabajo_Individual_Parcial2_Inferencia_Lopez_Benjamin.pdf", descargar: "docs/individuales/benjamin_lopez/Trabajo_Individual_Parcial2_Inferencia_Lopez_Benjamin.pdf" },
          { icono: "📊", titulo: "Manual de Excel (Parte 2)", desc: "Guía paso a paso en Microsoft Excel con capturas y fórmulas.", ver: "docs/individuales/benjamin_lopez/Manual_Excel_Parcial2_Inferencia_Lopez_Benjamin.pdf", descargar: "docs/individuales/benjamin_lopez/Manual_Excel_Parcial2_Inferencia_Lopez_Benjamin.pdf" },
          { icono: "📘", titulo: "Manual de Jamovi 2.7 (Parte 2)", desc: "Guía de pruebas t y tablas de contingencia en Jamovi.", ver: "docs/individuales/benjamin_lopez/Manual_Jamovi_Parcial2_Inferencia_Lopez_Benjamin.pdf", descargar: "docs/individuales/benjamin_lopez/Manual_Jamovi_Parcial2_Inferencia_Lopez_Benjamin.pdf" },
          { icono: "📈", titulo: "Libro Excel Inferencia (Parte 2)", desc: "Archivo dinámico con las 6 hojas de cálculo.", descargar: "docs/individuales/benjamin_lopez/Trabajo_Individual_Parcial2_Inferencia_P8_P9_Lopez_Benjamin.xlsx" },
          { icono: "🗺️", titulo: "Organizador Gráfico P2", desc: "Mapa interactivo de los temas del Segundo Parcial.", abrirNueva: "docs/individuales/benjamin_lopez/organizador_parcial2_inferencia.html" },
          { icono: "📑", titulo: "Informe Distribuciones (Parte 1)", desc: "Modelos Binomial, Hipergeométrica, Poisson, Uniforme, Normal y Exponencial.", ver: "docs/individuales/benjamin_lopez/Trabajo_Individual_Parcial2_Lopez_Benjamin.pdf", descargar: "docs/individuales/benjamin_lopez/Trabajo_Individual_Parcial2_Lopez_Benjamin.pdf" },
          { icono: "📒", titulo: "Manual y Excel Distribuciones (Parte 1)", desc: "Manual de cálculos y libro Excel de la Fase 1.", ver: "docs/individuales/benjamin_lopez/Manual_Excel_Parcial2_Lopez_Benjamin.pdf", descargar: "docs/individuales/benjamin_lopez/Trabajo_Individual_Parcial2_P8_P9_Lopez_Benjamin.xlsx" }
        ]
      },
      {
        nombre: "Esteban Cuichan",
        variable: "Pregunta 6 (Inferencia y Distribuciones)",
        estado: "Sincronizado con Google Drive",
        drive: "https://drive.google.com/drive/folders/1fxjC7CvvILIexyu8HUEo8adYhtTASjgS",
        recursos: [
          { icono: "📄", titulo: "Informe Individual (Parte 2)", desc: "Trabajo individual de inferencia estadística.", ver: "https://drive.google.com/file/d/1kMtbP24GILtcCVEGYoI5951AO6fXbJ49/preview", descargar: "https://drive.google.com/uc?export=download&id=1kMtbP24GILtcCVEGYoI5951AO6fXbJ49" },
          { icono: "📘", titulo: "Manual de Jamovi (Parte 2)", desc: "Guía de análisis estadístico en Jamovi.", ver: "https://drive.google.com/file/d/1IkUBTzCnzvR18-aGVrc66uC2xgYCezjD/preview", descargar: "https://drive.google.com/uc?export=download&id=1IkUBTzCnzvR18-aGVrc66uC2xgYCezjD" },
          { icono: "📈", titulo: "Excel y Jamovi (.xlsx / .omv)", desc: "Archivo Excel de inferencia y resultados Jamovi.", descargar: "https://drive.google.com/uc?export=download&id=1jBiGJBUJ6NvC7kn9C5R8v6DY0KtL61D7", descargarExtra: "https://drive.google.com/uc?export=download&id=1L41Nvo27QTTuXJ8_LpQGJkr1TzfGqnqe" },
          { icono: "📑", titulo: "Distribuciones (Parte 1)", desc: "Informe y manual de distribuciones de probabilidad.", ver: "https://drive.google.com/file/d/1GJQM_QFQ7qgxAlxh1zl20qCzsRr0Cp72/preview", descargar: "https://drive.google.com/uc?export=download&id=1X8kWmgXfHc3NCbBGhnEZ43Il_n3vd8eP" }
        ]
      },
      {
        nombre: "Ian Escobar",
        variable: "Pregunta 3 (Inferencia y Distribuciones)",
        estado: "Sincronizado con Google Drive",
        drive: "https://drive.google.com/drive/folders/1qLpN5240OPg4Lt0uwbMpblq3OLNY_jJK",
        recursos: [
          { icono: "📄", titulo: "Informe Individual Inferencia (Parte 2)", desc: "Documento individual del segundo parcial.", ver: "https://drive.google.com/file/d/1H91IyKiJWEMY5W0TUEGRrC8OqXxDZhX1/preview", descargar: "https://drive.google.com/uc?export=download&id=1H91IyKiJWEMY5W0TUEGRrC8OqXxDZhX1" },
          { icono: "📊", titulo: "Manual de Excel (Parte 2)", desc: "Guía de procedimientos en Microsoft Excel.", ver: "https://drive.google.com/file/d/1eDsVyW-_hAfLE1SlP7lIoq-7aYHT477L/preview", descargar: "https://drive.google.com/uc?export=download&id=1eDsVyW-_hAfLE1SlP7lIoq-7aYHT477L" },
          { icono: "📘", titulo: "Manual de Jamovi (Parte 2)", desc: "Guía de procedimientos en Jamovi.", ver: "https://drive.google.com/file/d/1dEZjgSdbP5mUEi2nKuYQlvPntUceb4fS/preview", descargar: "https://drive.google.com/uc?export=download&id=1dEZjgSdbP5mUEi2nKuYQlvPntUceb4fS" },
          { icono: "📈", titulo: "Archivo Excel Inferencia (Parte 2)", desc: "Base de datos y cálculos en Excel.", descargar: "https://drive.google.com/uc?export=download&id=1JCc1ifAHjwKuQTmyCb87HnTVglElo-qp" },
          { icono: "📑", titulo: "Distribuciones (Parte 1)", desc: "Ejercicios y soluciones de la primera fase.", ver: "https://drive.google.com/file/d/1_0z8K9wpZdUzCwLmBpwJxg8RzfmdHyzi/preview", descargar: "https://drive.google.com/uc?export=download&id=1ynX5fAlUvXve59wiYIi_FozWH2dF4Rhs" }
        ]
      },
      {
        nombre: "Isaac Recalde",
        variable: "Pregunta 2 (Inferencia y Distribuciones)",
        estado: "Sincronizado con Google Drive",
        drive: "https://drive.google.com/drive/folders/1uL05ZgmKlOfngcNs_3YO_TiDzdPdNjTZ",
        recursos: [
          { icono: "📄", titulo: "Análisis e Interpretación (Parte 2)", desc: "Documento actualizado de análisis e interpretación (.docx).", ver: "https://drive.google.com/file/d/1SNNaLQdRzu4cJ_a-3D2TvVdw6MJ4lxoP/preview", descargar: "https://drive.google.com/uc?export=download&id=1SNNaLQdRzu4cJ_a-3D2TvVdw6MJ4lxoP" },
          { icono: "📘", titulo: "Manual Excel y Jamovi (Parte 2)", desc: "Guía combinada de procedimientos en software.", ver: "https://drive.google.com/file/d/1uxxaiilx3nrk0U2SvoRzXUwAAqBZvzUA/preview", descargar: "https://drive.google.com/uc?export=download&id=1uxxaiilx3nrk0U2SvoRzXUwAAqBZvzUA" },
          { icono: "📈", titulo: "Archivo Excel Inferencia (Parte 2)", desc: "Libro de cálculos de la Pregunta 2.", descargar: "https://drive.google.com/uc?export=download&id=1Ce5sgOqxL7XF5mlEt_F4MiF8ePhSSmH6" },
          { icono: "📑", titulo: "Distribuciones (Parte 1)", desc: "Informe de distribuciones de probabilidad.", ver: "https://drive.google.com/file/d/1Zlqr4kCHDHq5Dlp2gUh5CubiaBgz6_A4/preview", descargar: "https://drive.google.com/uc?export=download&id=1lnWbtS-MHy3ZGvrUtPUg_Saim6Rxg-80" }
        ]
      },
      {
        nombre: "Jeremy Márquez",
        variable: "Pregunta 7 (Inferencia y Distribuciones)",
        estado: "Sincronizado con Google Drive",
        drive: "https://drive.google.com/drive/folders/1G528UVDlr3LcxGVUIyUxjsJ5bVWbr2gA",
        recursos: [
          { icono: "📄", titulo: "Trabajo Individual (Parte 2)", desc: "Informe individual de inferencia estadística.", ver: "https://drive.google.com/file/d/1o6uF3SE9ALJK_xjN7J9OcVkGIeV0oUf2/preview", descargar: "https://drive.google.com/uc?export=download&id=1o6uF3SE9ALJK_xjN7J9OcVkGIeV0oUf2" },
          { icono: "📘", titulo: "Manual Excel y Jamovi (Parte 2)", desc: "Guía de software para pruebas e intervalos.", ver: "https://drive.google.com/file/d/1fGRTIYtfv2CshD_Tg0AFbcBjQEw1t3ZQ/preview", descargar: "https://drive.google.com/uc?export=download&id=1fGRTIYtfv2CshD_Tg0AFbcBjQEw1t3ZQ" },
          { icono: "📈", titulo: "Archivo Excel (Parte 2)", desc: "Libro Excel con cálculos de la Pregunta 7.", descargar: "https://drive.google.com/uc?export=download&id=1bkCAEtzsXLvjAvRE9plcF1O-2RQNWYfn" }
        ]
      }
    ]
  },
  3: {
    titulo: "Tercer parcial",
    descripcion: "Sección reservada para los entregables del Tercer Parcial (ANOVA, regresión y correlación). Próximamente disponible.",
    pendiente: true
  }
};

function abrirParcial(numero, hacerScroll = true) {
  const info = datosParciales[numero];
  if (!info) return;

  parcialActual = numero;

  document.querySelectorAll(".btn-parcial").forEach((btn, idx) => {
    btn.classList.toggle("activo", idx + 1 === numero);
  });

  const seccion = document.getElementById("contenido-parcial");
  const seccionIntegrante = document.getElementById("contenido-integrante");
  const titulo = document.getElementById("titulo-parcial");
  const descripcion = document.getElementById("descripcion-parcial");
  const contenedor = document.getElementById("contenido-dinamico");

  seccionIntegrante.hidden = true;
  seccion.hidden = false;

  titulo.textContent = info.titulo;
  descripcion.textContent = info.descripcion;

  if (info.pendiente) {
    contenedor.innerHTML = `
      <div class="tarjeta-grupal">
        <div class="icono-tarjeta">🚧</div>
        <h3>Contenido en preparación</h3>
        <p>Los informes, hojas de cálculo, manuales y videos correspondientes al Tercer Parcial se publicarán conforme avance el cronograma académico.</p>
      </div>
    `;
    seccion.scrollIntoView({ behavior: "smooth" });
    return;
  }

  let bloqueInformeGrupal = "";
  if (numero === 1) {
    bloqueInformeGrupal = `
      <div class="tarjeta-grupal">
        <div class="icono-tarjeta">📚</div>
        <h3>Informe general de la encuesta</h3>
        <p>Documento grupal con la depuración y análisis descriptivo de las 17 variables del Primer Parcial.</p>
        <div class="acciones-fila">
          <button class="boton-accion" onclick="abrirModal('docs/grupal/Informe_General_Encuesta.pdf', 'Informe General de la Encuesta — Primer Parcial')">Ver PDF</button>
          <a href="docs/grupal/respuestas_crudas.csv" download class="boton-accion boton-outline">CSV Crudo</a>
          <a href="docs/grupal/datos_jamovi.csv" download class="boton-accion boton-outline">CSV Jamovi</a>
        </div>
      </div>
    `;
  } else if (numero === 2 && info.driveGeneral) {
    bloqueInformeGrupal = `
      <div class="tarjeta-grupal">
        <div class="icono-tarjeta">🗂️</div>
        <h3>Repositorio General en Google Drive</h3>
        <p>Acceso directo a las carpetas individuales (Parte 1 y Parte 2) de los cinco integrantes del equipo.</p>
        <div class="acciones-fila">
          <a href="${info.driveGeneral}" target="_blank" rel="noopener" class="boton-accion">Abrir carpeta Drive</a>
        </div>
      </div>
    `;
  }

  const videosHTML = info.videos.map((v) => `
    <div class="tarjeta-grupal">
      <div class="icono-tarjeta">▶</div>
      <h3>${v.titulo}</h3>
      <p>${v.descripcion}</p>
      <div class="video-wrap">
        <iframe src="${v.embed}" title="${v.titulo}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
      </div>
      <div class="acciones-fila">
        <a href="${v.url}" target="_blank" rel="noopener" class="boton-accion boton-outline">Ver en YouTube</a>
      </div>
    </div>
  `).join("");

  const integrantesHTML = info.integrantes.map((persona, index) => {
    const numFormateado = String(index + 1).padStart(2, "0");
    return `
      <div class="tarjeta-integrante clicable" onclick="abrirIntegrante(${index})">
        <span class="numero-integrante">${numFormateado}</span>
        <h3>${persona.nombre}</h3>
        <p>${persona.variable}</p>
        <span class="estado-material">${persona.estado} →</span>
      </div>
    `;
  }).join("");

  contenedor.innerHTML = `
    <div class="bloque-grupal">
      <div class="titulo-bloque">
        <span>01</span>
        <div>
          <h3>Trabajo grupal</h3>
          <p>Material académico desarrollado en equipo (${info.titulo.toLowerCase()}).</p>
        </div>
      </div>
      <div class="rejilla-grupal">
        ${bloqueInformeGrupal}
        ${videosHTML}
      </div>
    </div>

    <div class="bloque-integrantes">
      <div class="titulo-bloque">
        <span>02</span>
        <div>
          <h3>Trabajos individuales</h3>
          <p>Selecciona un integrante para consultar su informe, manuales, Excel y Jamovi.</p>
        </div>
      </div>
      <div class="rejilla-integrantes">
        ${integrantesHTML}
      </div>
    </div>
  `;

  if (hacerScroll) {
    seccion.scrollIntoView({ behavior: "smooth" });
  }
}

function abrirIntegrante(indice) {
  const info = datosParciales[parcialActual];
  const persona = info.integrantes[indice];
  if (!persona) return;

  const seccion = document.getElementById("contenido-integrante");
  const nombre = document.getElementById("nombre-integrante");
  const sub = document.getElementById("variable-integrante");
  const driveWrap = document.getElementById("drive-integrante");
  const recursos = document.getElementById("recursos-integrante");

  seccion.hidden = false;
  nombre.textContent = `${persona.nombre} — ${info.titulo}`;
  sub.textContent = persona.variable;

  if (persona.drive) {
    driveWrap.innerHTML = `<a href="${persona.drive}" target="_blank" rel="noopener" class="boton-accion boton-outline">Abrir carpeta en Drive</a>`;
  } else {
    driveWrap.innerHTML = "";
  }

  recursos.innerHTML = `
    <div class="rejilla-integrantes">
      ${persona.recursos.map((r) => {
        const botones = [];
        if (r.ver) {
          const safeTitle = `${r.titulo} — ${persona.nombre}`.replace(/'/g, "");
          botones.push(`<button class="boton-accion" onclick="abrirModal('${r.ver}', '${safeTitle}')">Ver documento</button>`);
        }
        if (r.abrirNueva) {
          botones.push(`<a href="${r.abrirNueva}" target="_blank" rel="noopener" class="boton-accion">Abrir interactivo</a>`);
        }
        if (r.descargar) {
          botones.push(`<a href="${r.descargar}" target="_blank" rel="noopener" download class="boton-accion boton-outline">Descargar</a>`);
        }
        if (r.descargarExtra) {
          botones.push(`<a href="${r.descargarExtra}" target="_blank" rel="noopener" download class="boton-accion boton-outline">Descargar OMV</a>`);
        }
        return `
          <div class="tarjeta-integrante">
            <div class="icono-tarjeta">${r.icono}</div>
            <h3>${r.titulo}</h3>
            <p>${r.desc}</p>
            <div class="acciones-fila">${botones.join("")}</div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  if (hacerScroll) {
    seccion.scrollIntoView({ behavior: "smooth" });
  }
}

function regresarIntegrantes() {
  document.getElementById("contenido-integrante").hidden = true;
  document.getElementById("contenido-dinamico").scrollIntoView({ behavior: "smooth" });
}

function abrirModal(url, titulo) {
  document.getElementById("modal-titulo").textContent = titulo;
  document.getElementById("modal-iframe").src = url;
  document.getElementById("modal-nueva").href = url;
  document.getElementById("pdf-modal").hidden = false;
}

function cerrarModal() {
  document.getElementById("pdf-modal").hidden = true;
  document.getElementById("modal-iframe").src = "";
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cerrarModal();
});

// Cargar Parcial 2 por defecto al abrir sin desplazar el scroll inicial
document.addEventListener("DOMContentLoaded", () => {
  abrirParcial(2, false);
});
