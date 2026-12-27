const miTelefono = "@wicontable";
const miTelegram = "https://telegram.me/wicontable";

const productos = [
   {
        id: 3,
        nombre: "Consulta Datos NIT (DIAN)",
        url: "consulta-datos-nit.html",
        formato: "Ejecutable .exe",
        mostrarTecnica: true,
        etiqueta: "¡NUEVA!",
        desc: "<b>REF005</b><p><b>¡Deja de consultar los NIT uno por uno!</b> Automatiza la verificación de información tributaria de tus clientes, proveedores y terceros mediante consultas individuales y masivas directamente desde fuentes de la DIAN.</p><p>Carga tu archivo de Excel, inicia la consulta y exporta los resultados para su análisis. Compatible con Windows; ideal para contadores públicos, auxiliares contables, revisores fiscales, auditores y empresas que requieren validar información de terceros y preparar información exógena.</p><br><b>Actualizada el 23-12-2026</b>",
        caracteristicas: [
            "<div class=\"feature-block\"><p class=\"feature-block-title\">🚀 ¿Qué podrás hacer con esta herramienta?</p><p>Carga tu archivo de Excel, procesa tus registros individuales o masivos directamente desde fuentes de la DIAN y exporta los resultados organizados para su posterior análisis.</p><ul class=\"feature-sublist\"><li>Consultar el estado del RUT e identificar inconsistencias.</li><li>Consultar responsabilidades tributarias disponibles y verificar nombres o razones sociales.</li><li>Cruzar información con el listado de proveedores ficticios y procesar registros duplicados sin omitirlos.</li><li>Exportar resultados a Excel y acceder a formatos y enlaces oficiales de la DIAN.</li></ul></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">🔎 MÓDULO 1 | Inconsistencias R.U.T.</p><ul class=\"feature-sublist\"><li>Consulta individual y masiva de NIT.</li><li>Verificación de nombres, apellidos y razón social.</li><li>Consulta del dígito de verificación.</li><li>Identificación de inconsistencias y publicaciones de la DIAN.</li></ul></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">📋 MÓDULO 2 | Estado R.U.T.</p><ul class=\"feature-sublist\"><li>Consulta del estado del RUT (ACTIVO, SUSPENDIDO, CANCELADO..).</li><li>Consulta con y sin responsabilidades tributarias.</li><li>Identificación de información tributaria disponible.</li><li>Cruce con el listado oficial de proveedores ficticios.</li><li>Procesamiento de registros repetidos mediante consultas independientes (sin omitir duplicados).</li></ul></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">📚 MÓDULO 3 | Referencias</p><ul class=\"feature-sublist\"><li>Acceso a formularios e instructivos oficiales.</li><li>Enlaces de consulta tributaria.</li><li>Acceso a formatos y recursos de la DIAN.</li></ul></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">💻 Beneficios adicionales</p><ul class=\"feature-sublist\"><li>Importación y exportación de archivos Excel.</li><li>Consultas sin ingresar usuario ni contraseña.</li><li>Posibilidad de pausar, reanudar y detener consultas.</li><li>Licencia vinculada al equipo.</li><li>Pago único, sin mensualidades.</li><li>Instalación y acompañamiento técnico remoto.</li></ul></div>",
            "<div class=\"feature-closing\"><b>🎯 Ideal para:</b> contadores públicos, auxiliares contables, revisores fiscales, auditores y empresas que necesitan validar información de terceros y preparar la información exógena.</div>"
        ],
        nota: "<p>En <b>WiCONTABLE</b> queremos que puedas comenzar a utilizar nuestra herramienta de forma segura, sencilla y con el acompañamiento necesario.</p><br><p><b>🖥️ Instalación y asistencia remota</b></p><p>Para realizar la instalación, configuración inicial y pruebas de funcionamiento, nuestro equipo técnico utiliza <b>AnyDesk</b>, una herramienta de conexión remota que nos permite brindarte asistencia directamente en tu computador.</p><p>Cada equipo se registra de manera individual durante el proceso de instalación (<b>licencia vinculada al equipo</b>). Por tu seguridad, las comunicaciones de soporte se realizan exclusivamente a través del número de celular o usuario de contacto que hayas registrado con nosotros.</p><p>La conexión remota requiere tu autorización y participación durante la asistencia.</p><br><p><b>🎥 Videotutorial antes de adquirir</b></p><p>Te recomendamos <b>ver el videotutorial antes de realizar la compra</b> para conocer sus funcionalidades y requisitos.</p><br><p><b>⏱️ Tiempo de instalación y pruebas</b></p><p>Te sugerimos disponer de aproximadamente <b>15 minutos</b> para la instalación y configuración inicial con tu propio listado de NITs para pruebas.</p><br><p><b>🔄 Compatibilidad con los servicios de la DIAN</b></p><p>Nuestra herramienta interactúa con portales de terceros; cuando se presenten cambios que afecten el funcionamiento, evaluaremos su impacto para realizar los ajustes viables.</p><br><div class=\"warranty-policy-box\" style=\"margin-top: 14px; padding: 14px 16px; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px;\"><strong style=\"color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 8px;\">Garantía y Licencia de Uso:</strong><ul style=\"margin: 0 0 10px 18px; padding: 0; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;\"><li><b>Licencia vinculada al equipo sin fecha de vencimiento:</b> Pago único sin mensualidades mientras se mantengan las condiciones técnicas de la DIAN.</li><li><b>Entrega probada y garantizada:</b> Verificación de funcionamiento en vivo durante la instalación con registros de prueba.</li></ul><p style=\"margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;\"><b>Asistencia técnica:</b> Instalación y soporte remoto vía AnyDesk directo en su computador.</p></div>",
        precio: "COP $30.000",
        tipoPago: "Pago único",
        video: "video/RUT2026.mp4",
        youtube: "https://youtu.be/4FSVsSZjvLE",
        fotos: ["img/p3-0.webp", "img/p3-1.webp", "img/p3-2.webp", "img/p3-3.webp", "img/p3-4.webp"]
    },
                  {
        id: 7,
        nombre: "WiCONTABLE Lite",
        url: "wicontable-lite.html",
        formato: "Ejecutable .exe",
        mostrarTecnica: true,
        etiqueta: "¡EN PRODUCCION!",
        desc: "<b>REF001</b><p>La primera solución contable que permite consultar de manera masiva en 10 plataformas claves: REGISTRADURIA, PROCURADURIA, SISBÉN, DIAN, POLICIA, RUAF, SISPRO, RUES, SIMIT, FOSYGA. Pensada para contadores y profesionales financieros para optimizar la auditoria de terceros.<p><br><b>Actualizada el XX-12-2026</b>",
        caracteristicas: ["Facilite la depuración de terceros para Exógena, migraciones ERP y otros reportes regulatorios, auditando la identidad fiscal (NIT/C.C.) exigida según los parámetros de consulta de cada entidad.", "¡EN PRODUCCION!", "¡EN PRODUCCION!", "¡EN PRODUCCION!", "¡EN PRODUCCION!", "¡EN PRODUCCION!", "¡EN PRODUCCION!", "¡EN PRODUCCION!", "¡EN PRODUCCION!", "¡EN PRODUCCION!", "¡EN PRODUCCION!"],
        nota: "<p>En <b>WiCONTABLE</b> queremos que puedas comenzar a utilizar nuestra herramienta de forma segura, sencilla y con el acompañamiento necesario.</p><br><p><b>🖥️ Instalación y asistencia remota</b></p><p>Para realizar la instalación, configuración inicial y pruebas de funcionamiento, nuestro equipo técnico utiliza <b>AnyDesk</b>, una herramienta de conexión remota que nos permite brindarte asistencia directamente en tu computador.</p><p>Cada equipo se registra de manera individual durante el proceso de instalación. Por tu seguridad, las comunicaciones de soporte se realizan exclusivamente a través del número de celular o usuario de contacto que hayas registrado con nosotros.</p><p>La conexión remota requiere tu autorización y participación durante la asistencia.</p><br><p><b>🎥 Videotutorial antes de adquirir</b></p><p>Te recomendamos <b>ver el videotutorial antes de realizar la compra</b> para conocer sus funcionalidades y requisitos.</p><br><p><b>⏱️ Tiempo de instalación y pruebas</b></p><p>Te sugerimos disponer de aproximadamente <b>15 minutos</b> para la instalación y configuración inicial con registros para pruebas.</p><br><p><b>🔄 Compatibilidad con los servicios de la DIAN</b></p><p>Nuestra herramienta interactúa con portales de terceros; cuando se presenten cambios que afecten el funcionamiento, evaluaremos su impacto para realizar los ajustes viables.</p><br><div class=\"warranty-policy-box\" style=\"margin-top: 14px; padding: 14px 16px; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px;\"><strong style=\"color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 8px;\">Garantía y Licencia de Uso:</strong><ul style=\"margin: 0 0 10px 18px; padding: 0; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;\"><li><b>Licencia sin fecha de vencimiento:</b> Pago único sin mensualidades mientras se mantengan las condiciones técnicas de la DIAN.</li><li><b>Entrega probada y garantizada:</b> Verificación de funcionamiento en vivo durante la instalación con registros de prueba.</li></ul><p style=\"margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;\"><b>Asistencia técnica:</b> Instalación y soporte remoto vía AnyDesk directo en su computador.</p></div>",
        precio: "COP $69.900",
        tipoPago: "Pago único",
        video: "video/WiCONTABLE.mp4",
        youtube: "",
        fotos: ["img/p0-0.webp", "img/p0-1.webp"]
    }, 
           {
        id: 2,
        nombre: "PDFs/ZIPs Downloader (DIAN)",
        url: "pdfs-downloader.html",
        formato: "Extensión Web .crx",
        mostrarTecnica: true,
        etiqueta: "ACTIVA",
        desc: "<b>REF006</b> <p>Descarga, organiza y transforma tus documentos electrónicos de la DIAN en información contable lista para usar. Consulta y baja archivos en PDF, ZIP o XML de forma individual o masiva, evita duplicados, personaliza los nombres de tus archivos y exporta los datos directo a Excel. Una herramienta diseñada específicamente para contadores, auxiliares contables, revisores fiscales y empresas.</p><br><b>Actualizada el 07-12-2026</b>",
        caracteristicas: [
            "<div class=\"feature-block\"><p class=\"feature-block-title\">🚀 Simplifica tu gestión documental y contable</p><p>Seis módulos en una sola herramienta para reducir tareas repetitivas de consulta, descarga, renombrado y extracción de información.</p></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">📄 1. F.E - N.C - N.D | Descarga API - PDF's</p><p>Descarga individual o masiva de facturas electrónicas, notas crédito y notas débito en PDF mediante CUFE/CUDE; no requiere NIT, Token y/o Certificado Digital.</p><ul class=\"feature-sublist\"><li>Importa listados Excel o ingresa identificadores manualmente.</li><li>Selecciona carpetas de destino, detecta archivos existentes y exporta registros fallidos.</li></ul></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">🌐 2. CUDE - CUNE - CUDS - CUFE | Descarga pública - PDF's</p><p>Consulta documentos electrónicos en PDF mediante identificadores y Nit; este proceso se hace directamente en la web https://catalogo-vpfe.dian.gov.co/User/SearchDocument#; no requiere Token y/o Certificado Digital.</p><ul class=\"feature-sublist\"><li>Importa registros desde Excel o ingrésalos manualmente.</li><li>Configura pestañas y reintentos; completa automaticamente las verificaciones de seguridad que solicite la DIAN.</li></ul></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">📦 3. Descarga F.E ZIP | Descarga y organización masiva</p><p>Consulta y descarga archivos ZIP de facturas electrónicas utilizando una sesión token vigente y autorizada en la DIAN.</p><ul class=\"feature-sublist\"><li>Filtra documentos por estado, fecha, folio, tipo, emisor, receptor y total.</li><li>Segundo intento automático ante errores recuperables y reintento de registros fallidos.</li><li>Personaliza los nombres durante la descarga o renombra ZIP existentes utilizando los datos del XML interno.</li></ul></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">📑 4. Descarga XML | Descarga y organización masiva</p><p>Descarga archivos XML desde Facturación Gratuita de la DIAN con una sesión token autorizada.</p><ul class=\"feature-sublist\"><li>Importa listados Excel o ingresa identificadores manualmente.</li><li>Guarda directamente en una carpeta autorizada, con nombre original o personalizado.</li><li>Identifica documentos previamente descargados y conserva el contenido original.</li></ul></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">🛠️ 5. Tools PDF | Gestión y extracción contable</p><p>Organiza los PDF de tu equipo y transforma la información disponible en reportes Excel.</p><ul class=\"feature-sublist\"><li>Renombra archivos mediante campos personalizados, orden y separadores.</li><li>Genera listados de archivos y subcarpetas.</li><li>Extrae datos generales, ítems, impuestos, retenciones, bases gravables y totales según el documento.</li><li>Extrae devengados y deducciones de nómina electrónica.</li><li>Auxiliar opcional para la vista previa de PDF en Windows, sujeto a las políticas de seguridad del equipo.</li></ul></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">💻 6. Tools XML | Gestión y extracción estructurada</p><p>Procesa la información directamente desde los nodos, subnodos y atributos de los XML.</p><ul class=\"feature-sublist\"><li>Identifica estructuras documentales, genera listados y renombra archivos con campos personalizados.</li><li>Exporta reportes Excel por familia documental con encabezados homologados.</li><li>Conserva la precisión decimal original y extrae los conceptos presentes, sin crear filas artificiales por conceptos ausentes.</li><li>Conserva el contenido original del XML durante el renombrado.</li></ul></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">📊 Documentos electrónicos y reportes Excel</p><p>Según el formato, la estructura y la información disponible, los reportes pueden incluir facturas electrónicas, notas crédito y débito, documentos soporte y sus ajustes, nómina electrónica y sus ajustes, documentos equivalentes POS, servicios públicos, transporte aéreo y terrestre, peajes y extractos. Verifica los resultados frente a los documentos originales antes de utilizarlos contablemente.</p></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">🛡️ Control de documentos duplicados</p><p>Los cuatro módulos de descarga incorporan mecanismos para identificar archivos existentes y reducir descargas repetidas. La detección depende del acceso autorizado a las carpetas y de la información disponible según el módulo.</p></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">🏢 Gestión de múltiples empresas</p><p>Gestiona documentos de distintos clientes y empresas desde tu equipo autorizado, con los identificadores y permisos correspondientes.</p></div>",
            "<div class=\"feature-block\"><p class=\"feature-block-title\">🔐 Procesamiento local y control del usuario</p><p>La organización, el renombrado y la extracción se realizan en tu equipo. Las consultas y descargas se comunican con los servicios de la DIAN. La extensión no solicita directamente tu usuario ni contraseña DIAN; algunas operaciones requieren una sesión o autorización vigente.</p></div>",
            "<div class=\"feature-closing\"><b>WiCONTABLE: menos tareas repetitivas, más tiempo para tu gestión contable.</b></div>"
        ],
        nota: "<p>En <b>WiCONTABLE</b> queremos que puedas comenzar a utilizar nuestra herramienta de forma segura, sencilla y con el acompañamiento necesario.</p><br><p><b>🖥️ Instalación y asistencia remota</b></p><p>Para realizar la instalación, configuración inicial y pruebas de funcionamiento, nuestro equipo técnico utiliza <b>AnyDesk</b>, una herramienta de conexión remota que nos permite brindarte asistencia directamente en tu computador.</p><p>Cada equipo se registra de manera individual durante el proceso de instalación. Por tu seguridad, las comunicaciones de soporte se realizan exclusivamente a través del número de celular o usuario de contacto que hayas registrado con nosotros.</p><p>La conexión remota requiere tu autorización y participación durante la asistencia.</p><br><p><b>🎥 Videotutorial antes de adquirir</b></p><p>Te recomendamos <b>ver el videotutorial antes de realizar la compra</b> para conocer sus funcionalidades y requisitos.</p><br><p><b>⏱️ Tiempo de instalación y pruebas</b></p><p>Te sugerimos disponer de aproximadamente <b>15 minutos</b> para la instalación y configuración inicial con registros para pruebas.</p><br><p><b>🔄 Compatibilidad con los servicios de la DIAN</b></p><p>Nuestra herramienta interactúa con portales de terceros; cuando se presenten cambios que afecten el funcionamiento, evaluaremos su impacto para realizar los ajustes viables.</p><br><div class=\"warranty-policy-box\" style=\"margin-top: 14px; padding: 14px 16px; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px;\"><strong style=\"color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 8px;\">Garantía y Licencia de Uso:</strong><ul style=\"margin: 0 0 10px 18px; padding: 0; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;\"><li><b>Licencia sin fecha de vencimiento:</b> Pago único sin mensualidades mientras se mantengan las condiciones técnicas de la DIAN.</li><li><b>Entrega probada y garantizada:</b> Verificación de funcionamiento en vivo durante la instalación con registros de prueba.</li></ul><p style=\"margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;\"><b>Asistencia técnica:</b> Instalación y soporte remoto vía AnyDesk directo en su computador.</p></div>",
        precio: "COP $50.000",
        tipoPago: "Pago único",
        video: "video/Pdfs.mp4",
        youtube: "https://youtu.be/wcPsxV2Smbk",
        fotos: ["img/p2-0.webp", "img/p2-1.webp", "img/p2-2.webp","img/p2-3.webp","img/p2-4.webp","img/p2-5.webp","img/p2-6.webp","img/p2-7.webp"]
    }, 
            
     {
        id: 14,
        nombre: "PDF Extract PRO",
        url: "pdfextractpro.html",
        formato: "Ejecutable .exe",
        mostrarTecnica: true,
etiqueta: "ACTIVA",
        desc: "<b>REF009</b><p><b>Concilias Bancos?</b>; esta es una herramienta orientada principalmente a profesionales de finanzas, contabilidad, ingeniería y análisis de datos que requieren estructurar información tabular atrapada en archivos PDF. <br><br><b>Nota importante:</b> Incluye beneficios que todo aquel que analiza datos debe tener si tu día a día es conciliar bancos, garantizando la privacidad y manejando informacion cofidencial de manera local sin exponer en la web.</b>",
        caracteristicas: ["<p><b>Conversión avanzada a Excel:</b> Es su función más destacada. Permite seleccionar tablas manualmente o usar detección automática para exportar datos limpios a .xlsx o .csv, ajustando filas, columnas y delimitadores antes de convertir.</p>","<p><b>Múltiples formatos de salida:</b> Convierte archivos PDF a Word, PowerPoint, AutoCAD (DWG/DXF), HTML, imágenes y texto plano.</p>", "<p><b>Motor OCR integrado:</b> Reconoce y extrae texto o tablas desde documentos escaneados o imágenes fotográficas en varios idiomas.</p>" , "<p><b>Procesamiento por lotes (Batch):</b> Permite convertir carpetas enteras de archivos PDF de manera simultánea sin intervención manual paso a paso.</p>", "<p><b>Edición y seguridad:</b> Incluye herramientas para modificar texto directamente en el PDF, agregar páginas, crear formularios interactivos, añadir firmas digitales y cifrar con contraseñas.</p>"],
        nota: "Se trata de una aplicación ejecutable (EXE) ajustada para mantener siempre la sesión activa y sin límites de tiempo; la aplicación se mantiene a la fecha completamente estable. <br><br><p><b>Acompañamiento AnyDesk:</b> Se recomienda tener instalado AnyDesk para conectarnos remotamente, asistir la instalación y realizar pruebas de funcionalidad con sus archivos PDF.</p> <br><p>Manejamos pago local COP y Binance USDT (Precio: <b>USDT $7</b> mediante Binance).</p> <br><div class=\"warranty-policy-box\" style=\"margin-top: 12px; padding: 14px 16px; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px;\"><strong style=\"color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 8px;\">Garantía y Licencia Permanente:</strong><ul style=\"margin: 0 0 10px 18px; padding: 0; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;\"><li><b>Sesión continua:</b> Herramienta optimizada sin vencimiento de licencia ni cobros periódicos.</li><li><b>Recomendación clave:</b> Se recomienda no actualizar y mantener la versión inicial para garantizar la compatibilidad local.</li></ul><p style=\"margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;\"><b>Importante:</b> Para hacer efectiva la garantía y asistencia técnica es indispensable permitir la conexión remota vía AnyDesk.</p></div>",
        precio: "COP $20.000",
        tipoPago: "Pago único",
        video: "video/pdfextractpro.mp4",
        youtube: "https://youtu.be/Oi_HuA9jlL0",
        fotos: ["img/p14-0.webp", "img/p14-1.webp", "img/p14-2.webp"]
    },
     
     {
        id: 13,
        nombre: "Trámites Digitales (DIAN)",
        url: "tramites-pn.html",
        formato: "Consultoria Contable",
        mostrarTecnica: false,
etiqueta: "DISPONIBLE",
        desc: "<b>REF010</b> Facilitamos la gestión y formalización de tus trámites ante la DIAN, garantizando la actualización de tu RUT, el restablecimiento de contraseñas y la activación de tu firma electrónica para cumplir con tus obligaciones sin complicaciones.",
    caracteristicas: [
        "Descarga copia del RUT solo con #cedula (Persona Natural).",
        "Gestión de contraseña vencida y restablecimiento.",
        "Generación y activación de la Firma Electrónica (Firma Digital) aunque no tengas como acceder al correo registrado ó Móvil.",
        "Actualización integral de datos en el RUT (actividad económica, ubicación y responsabilidades).",
        "Actualización integral de datos en el RUT (telefono y correo).",
        "Acompañamiento paso a paso para evitar errores y validar el trámite con éxito."
    ],
    nota: "El valor del servicio puede variar según el estado de la cuenta en el portal de la DIAN o la cantidad de modificaciones requeridas. <br><br><b>¡Contáctanos para gestionar tu trámite de forma rápida y segura!</b>",
        precio: "COP $60.000",
        tipoPago: "Tarifa base / Consultoría",
        video: "",
        fotos: ["img/p13-0.webp", "img/p13-1.webp", "img/p13-2.webp", "img/p13-3.webp", "img/p13-4.webp"]
    },  
   
           {
        id: 11,
        nombre: "Declaración de Renta Persona Natural (DIAN)",
        url: "declaracion-renta-pn.html",
        formato: "Consultoria Contable",
        mostrarTecnica: false,
etiqueta: "DISPONIBLE",
        desc: "<b>REF011</b> Brindamos asesoría integral en la elaboración y presentación de tu Declaración de Renta Persona Natural. Garantizamos total cumplimiento normativo y una optimización fiscal estratégica, tanto en el Formulario 210 como en el Formulario 110.",
        caracteristicas: ["Diagnóstico inicial de requisitos según topes de la DIAN.", "Análisis de deducciones y beneficios tributarios para pagar lo justo.", "Elaboración del borrador y presentación de formulario 110/210.", "Acompañamiento en el proceso de pago y firma electrónica.", "Entrega de informe detallado de la declaración presentada."],
        nota: "El valor del servicio puede variar según la complejidad de la realidad financiera del contribuyente (cantidad de cruce cedular, inversiones, etc.). <br><br><b>¡Contáctanos para una cotización personalizada!</b>",
        precio: "COP $300.000",
        tipoPago: "Tarifa base / Consultoría",
        video: "",
        fotos: ["img/p11-0.webp", "img/p11-1.webp", "img/p11-2.webp", "img/p11-3.webp", "img/p11-4.webp"]
    },
      {
        id: 12,
        nombre: "Reportes Renta P.N A.G2025 (DIAN)",
        url: "reporte-rentapn.html",
        formato: "Extensión Web .crx",
        mostrarTecnica: true,
        etiqueta: "ACTIVA",
        desc: "<b>REF002</b><p>Accede desde Windows y/o macOS y ahorra tiempo en esta temporada de Renta de Personas Naturales (Año Gravable 2025). Descarga y renombra automáticamente tus listados de facturas electrónicas y exógena sugerida para una validación rápida, precisa y sin esfuerzo de reportes desde periodos 2013 a 2025.<p> <br><p>Además, puedes iniciar el aplicativo y elegir las 3 opciones de descarga, mientras estas en la sesión del contribuyente.<p><br><b>Actualizada el 21-07-2026</b>",
        caracteristicas: ["Inicia sesión del contribuyente.", "Puedes descargar masivamente reportes de exógena sugerida.", "Puedes descargar masivamente reportes factura electrónica y sus PDF's.", "Puedes descargar masivamente formularios 110/210 presentados.","Analizador tributario de exógena", "Esta herramienta es de apoyo para la temporada Agto a Oct 2026."],
        nota: "<p>Para brindarle un soporte técnico oportuno, requerimos conectarnos de forma remota a su equipo a través de <b>AnyDesk</b>.</p><br><p>Tenga en cuenta que este acceso quedará registrado de manera individual en cada computadora durante la instalación. Por su seguridad, nuestro equipo se comunicará exclusivamente al número de móvil o @usuario registrado con nosotros.</p><br><p>Asimismo, le recordamos que el funcionamiento de nuestra herramienta depende de plataformas de terceros integradas; cualquier cambio en los parámetros de dichas plataformas nos exime de responsabilidad sobre la continuidad del servicio.</p><br><p><b>RECUERDE:</b> Es importante ver el videotutorial antes de adquirir la herramienta. Le pedimos disponer de unos 15 minutos mientras realizamos la instalación y pruebas ingresando a un perfil de contribuyente.</p><br><div class=\"warranty-policy-box\" style=\"margin-top: 14px; padding: 14px 16px; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px;\"><strong style=\"color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 8px;\">Garantía y Licencia de Uso:</strong><ul style=\"margin: 0 0 10px 18px; padding: 0; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;\"><li><b>Licencia sin fecha de vencimiento:</b> Herramienta de pago único para la temporada tributaria sin cobros mensuales.</li><li><b>Entrega probada:</b> Asistencia para validar la descarga de reportes y formularios en su perfil de prueba.</li></ul><p style=\"margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;\"><b>Soporte técnico:</b> Conexión y acompañamiento paso a paso vía AnyDesk en su computador.</p></div>",
        precio: "COP $20.000",
        tipoPago: "Pago único",
        video: "video/ReportePN.mp4",
        youtube: "https://youtu.be/qa_wJjN3Nvo",
        fotos: ["img/p12-0.webp", "img/p12-1.webp", "img/p12-2.webp", "img/p12-3.webp"]
    },
{
        id: 4,
        nombre: "Microsoft 365 Genuina (1 AÑO)",
        url: "365-office.html",
        formato: "Credenciales",
        mostrarTecnica: false,
etiqueta: "DISPONIBLE",
        desc: "<b>REF004</b><p>Activa tu suite de Office de forma segura en Windows y/o MacOS mediante credenciales corporativas y olvídate de parches o cracks que ponen en riesgo la seguridad de tu PC. <br><br><b>Nota importante:</b> Tu cuenta incluye beneficios adicionales como almacenamiento en la nube. Te sugerimos usar este espacio únicamente para archivos no críticos o temporales. <br><br>El objetivo principal de esta credencial, y donde su efectividad está garantizada al 100 %, es para la activación y uso de Office en su versión de escritorio.<p><b> </b>",
        caracteristicas: ["Activación en hasta 5 dispositivos.", "Compatible con PC / MacOS / Android / iOS.", "Word, Excel, y PowerPoint, entre otros..", "No incluye Copilot ni complementos en la suite."],
        nota: "Se entrega un correo corporativo con una clave temporal. El usuario es responsable de asignar su propia clave personalizada. La credencial tiene un costo de pago único. En caso de pérdida de la clave creada por el usuario, no será posible recuperar el acceso. <br><br><p><b>Acompañamiento AnyDesk:</b> Se brinda apoyo técnico para la instalación y activación de manera remota mediante AnyDesk.</p> <br><p>Manejamos pago local COP y Binance USDT (Precio: <b>USDT $10</b> mediante Binance).</p> <br><div class=\"warranty-policy-box\" style=\"margin-top: 12px; padding: 14px 16px; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px;\"><strong style=\"color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 8px;\">Política de garantía (1 Año):</strong><ul style=\"margin: 0 0 10px 18px; padding: 0; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;\"><li><b>Garantía de 1 año:</b> Cobertura completa para el uso de la suite de escritorio (Word, Excel y PowerPoint).</li><li><b>Requisito indispensable:</b> Guardar la contraseña personalizada que asignó al primer ingreso para hacer efectiva la garantía.</li></ul><p style=\"margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;\"><b>Importante:</b> Para hacer efectiva la garantía y soporte es necesario permitir la asistencia remota vía AnyDesk.</p></div>",
        precio: "COP $25.000",
        tipoPago: "Pago único",
        video: "video/365.mp4",
        youtube: "https://youtu.be/jKVPmmDu1-I",
        fotos: ["img/p4-0.webp", "img/p4-1.webp", "img/p4-2.webp"]
    },
 {
        id: 8,
        nombre: "Windows 10/11 PRO (1 AÑO)",
        url: "windows-10-11.html",
        formato: "Credenciales",
        mostrarTecnica: false,
etiqueta: "DISPONIBLE",
        desc: "<b>REF000</b><p>Activa de forma segura con credenciales corporativas y evita el uso de parches o cracks que comprometen la seguridad de tu PC.<p><b> </b>",
        caracteristicas: ["Ingresa la clave digital asignada y listo."],
        nota: "Se entrega la clave al usuario final, quien es responsable de su buen uso. La clave permanece operativa de manera indefinida, garantizando acceso continuo y seguridad en todo momento. Pago único sin mensualidades. <br><br><p><b>Acompañamiento AnyDesk:</b> Se brinda apoyo para la instalación y activación de manera remota mediante AnyDesk.</p> <br><p>Manejamos pago local COP y Binance USDT (Precio: <b>USDT $7</b> mediante Binance).</p> <br><div class=\"warranty-policy-box\" style=\"margin-top: 12px; padding: 14px 16px; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px;\"><strong style=\"color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 8px;\">Garantía y Licencia Vitalicia:</strong><ul style=\"margin: 0 0 10px 18px; padding: 0; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;\"><li><b>Clave genuina permanente:</b> Permanece operativa de manera indefinida con un único pago.</li><li><b>Seguridad garantizada:</b> Activación oficial corporativa evitando parches o cracks maliciosos.</li></ul><p style=\"margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;\"><b>Asistencia técnica:</b> Apoyo para la activación remota mediante AnyDesk.</p></div>",
        precio: "COP $20.000",
        tipoPago: "Pago único",
        video: "",
        fotos: ["img/p8-0.webp", "img/p8-1.webp"]
    },
  {
        id: 9,
        nombre: "Anydesk V.6.0 (1 AÑO)",
        url: "anydesk-v6.html",
        formato: "Ejecutable .exe",
        mostrarTecnica: false,
etiqueta: "DISPONIBLE",
        desc: "<b>REF008</b>El software de escritorio remoto de alto rendimiento que permite compartir el escritorio sin latencia, un control remoto estable y una transmisión de datos rápida y segura entre dispositivos.<p><b> </b><p>",
        caracteristicas: ["Vea y controle la pantalla de otro dispositivo.", "No requiere licencia y puedes usarlo incluso si formateas tu PC en el futuro."],
        nota: "Se trata de una aplicación ejecutable (EXE) ajustada para mantener siempre la sesión activa y sin límites de tiempo; la aplicación se mantiene operativa de forma indefinida. <br><br><p>En caso de que el usuario tenga alguna versión instalada anteriormente, se recomienda limpiar registros anteriores mediante regedit para el óptimo funcionamiento de esta versión.</p> <br><p>Manejamos pago local COP y Binance USDT (Precio: <b>USDT $7</b> mediante Binance).</p> <br><div class=\"warranty-policy-box\" style=\"margin-top: 12px; padding: 14px 16px; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px;\"><strong style=\"color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 8px;\">Garantía y Operatividad Vitalicia:</strong><ul style=\"margin: 0 0 10px 18px; padding: 0; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;\"><li><b>Sesión sin límite de tiempo:</b> Herramienta ejecutable optimizada para mantenerse siempre activa.</li><li><b>Recomendación clave:</b> Se recomienda no actualizar y mantener la versión inicial entregada para preservar la estabilidad.</li></ul><p style=\"margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;\"><b>Soporte remoto:</b> Se brinda acompañamiento vía AnyDesk para la configuración inicial y pruebas de funcionamiento.</p></div>",
        precio: "COP $20.000",
        tipoPago: "Pago único",
        video: "",
        fotos: ["img/p9-0.webp", "img/p9-1.webp"]
    },
   
        {
        id: 6,
        nombre: "Gemini PRO (12 Meses)",
        url: "gemini-pro.html",
        formato: "Credenciales",
        mostrarTecnica: false,
etiqueta: "AGOTADO",
        desc: "Disfruta de 12 meses completos de Gemini PRO, con acceso a las funciones avanzadas de inteligencia artificial de Google, además de los beneficios incluidos con la promoción estudiantil.<p><b> </b><p>",
        caracteristicas: ["Acceso a Gemini Pro con tu cuenta personal GMAIL", "Modelos de IA avanzados para mayor rendimiento (Chat / Tarea).", "Investigación más profunda y preparación para exámenes; obtén acceso ampliado en Gemini y Gemini Notebook para analizar hasta 1,500 páginas de tus apunte.", "Más ayuda para escribir y preparación profesional; obtén acceso ampliado para generar un primer borrador, trabajar en tus argumentos y definir mejor tus ideas.", "Creación de contenido potenciada; crea imágenes y videos dinámicos fácilmente con más acceso a Gemini Omni Flash y Nano Banana Pro.", "Creación más rápida de código y proyectos; acceso ampliado a nuestra plataforma de desarrollo de IA: Google Antigravity, Jules, Google Developer Program premium y más.", "5 TB de almacenamiento²; almacenamiento total para Google Fotos, Drive y Gmail.", "Te permite elegir qué versión del modelo quieres utilizar según la complejidad de tu consulta: Hydrogen ó Neon."],
        nota: "Ten en cuenta las siguientes recomendaciones: <b>El enlace es de un solo uso.</b> Se recomienda canjearlo únicamente en la cuenta de Google donde deseas disfrutar el beneficio; una vez activado correctamente, el servicio quedará asociado a tu cuenta Gmail. <br><br><p><b>Te realizamos acompañamiento vía AnyDesk:</b> para ello tenerlo instalado para poder proceder y para validar una correcta activación. Es importante que estés en un PC; no es válido en Tablet ni celular para el acompañamiento. Para agilizar la activación se recomienda que el usuario tenga instalado VPN Proton o cualquiera de su preferencia, puede ser también vía extensión web.</p> <br><p>Manejamos pago local COP y Binance USDT (Precio: <b>USDT $15</b> mediante Binance).</p> <br><div class=\"warranty-policy-box\" style=\"margin-top: 12px; padding: 14px 16px; background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px;\"><strong style=\"color: var(--text-primary); font-size: 0.95rem; display: block; margin-bottom: 8px;\">Política de garantía:</strong><ul style=\"margin: 0 0 10px 18px; padding: 0; font-size: 0.88rem; color: var(--text-secondary); line-height: 1.55;\"><li><b>Compras anteriores al 25 de noviembre de 2026:</b> 3 meses de garantía.</li><li><b>Compras a partir del 25 de noviembre de 2026:</b> 1 mes de garantía.</li></ul><p style=\"margin: 0; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5;\"><b>Importante:</b> Para hacer efectiva la garantía es indispensable permitir la asistencia remota vía AnyDesk; de lo contrario, no será posible aplicarla.</p></div>",
        precio: "COP $40.000",
        tipoPago: "Pago único",
        video: "video/Gemini.mp4",
        youtube: "https://youtu.be/f1pKdYerHxg",
        fotos: ["img/p6-0.webp", "img/p6-1.webp", "img/p6-2.webp", "img/p6-3.webp", "img/p6-4.webp", "img/p6-5.webp"]
    }, 
{
        id: 10,
        nombre: "Plataformas/Membresías",
        url: "plataforma-membresias.html",
        formato: "Credenciales",
        mostrarTecnica: false,
etiqueta: "DISPONIBLE",
        desc: "Te invitamos a visualizar nuestro catalogo de ocio, producción y entretenimiento con los mejores precios del mercado.<p><b> </b><p>",
        caracteristicas: ["Plataformas Streaming.", "Antivirus.", "IA.", "VPN.", "Diseño.", "Cursos.", "Juegos"],
        nota: "(En ver videotutorial encontrarás lista de precios y plataformas) Las membresias son en la mayoria mensuales y otras con oferta de hasta 3 y 12 meses. <b>Escribenos y podemos ampliar la información de interes.</b>",
        precio: "Desde COP $1.500",
        video: "https://acortar.link/Plataformax",
        fotos: ["img/p10-0.webp"]
    }



];



