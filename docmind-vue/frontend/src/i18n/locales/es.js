export default {
  app: {
    name: "DocMind",
    tagline: "Chat con tus PDFs. 100% local, 100% gratuito.",
  },
  nav: { uploadPdf: "Subir PDF", library: "Biblioteca" },
  topbar: {
    pdf: "PDF",
    extract: "Extraer",
    export: "Exportar",
    clear: "Limpiar",
    hidePdf: "Ocultar PDF",
    showPdf: "Ver PDF",
  },
  home: {
    badge: "Vue 3 · Pinia · Vite · Ollama",
    uploadBtn: "Sube tu primer PDF →",
    features: {
      chat: {
        title: "Chat Inteligente",
        desc: "Pregunta cualquier cosa sobre el documento en lenguaje natural",
      },
      extract: {
        title: "Extracción",
        desc: "Resúmenes, puntos clave, entidades, tablas en un clic",
      },
      schema: {
        title: "Esquematizar",
        desc: "Convierte cualquier extracción en un esquema visual interactivo",
      },
      viewer: {
        title: "Visor PDF",
        desc: "Lee el documento lado a lado mientras chateas",
      },
      download: {
        title: "Descargar",
        desc: "Exporta todo como Markdown o PDF imprimible",
      },
      private: {
        title: "Privado & Gratis",
        desc: "Ollama llama3.2 local. Sin APIs externas, sin costes",
      },
    },
  },
  sidebar: {
    deleteConfirm: "¿Eliminar documento?",
    deleted: "Documento eliminado",
  },
  chat: {
    placeholder: "Pregunta algo sobre el documento...",
    welcome: "¡Hola! Estoy listo para responder sobre",
    quick: [
      "📋 Resume este documento",
      "🎯 ¿Cuáles son los puntos clave?",
      "💡 ¿Qué conclusiones se pueden sacar?",
      "📅 Extrae fechas y datos importantes",
    ],
    cleared: "Chat limpiado",
    clearConfirm: "¿Limpiar conversación?",
  },
  extract: {
    title: "Extraer Información",
    btn: "Extraer →",
    extracting: "Extrayendo con llama3.2...",
    empty: "Selecciona un tipo y pulsa Extraer",
    types: {
      summary: "Resumen",
      keypoints: "Puntos Clave",
      entities: "Entidades",
      tables: "Tablas",
      custom: "Custom",
    },
    customPlaceholder: "Describe qué quieres extraer...",
    schema: "Esquematizar",
    schemaGenerating: "Generando...",
    downloadMd: "MD",
    downloadPdf: "PDF",
    schemaHint: "Haz clic en las secciones para expandir/colapsar",
    mdDownloaded: "¡Markdown descargado!",
    pdfReady: "¡PDF listo para imprimir!",
    errorDownload: "Error al descargar",
  },
  upload: {
    uploading: "Subiendo {name}...",
    success: "¡{name} subido!",
    onlyPdf: "Solo se aceptan PDFs",
  },
  pdf: { loading: "Cargando PDF..." },
  confirm: { accept: "Aceptar", cancel: "Cancelar" },
};
