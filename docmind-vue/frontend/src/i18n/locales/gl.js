export default {
  app: {
    name: "DocMind",
    tagline: "Chatea cos teus PDFs. 100% local, 100% gratuíto.",
  },
  nav: { uploadPdf: "Subir PDF", library: "Biblioteca" },
  topbar: {
    pdf: "PDF",
    extract: "Extraer",
    export: "Exportar",
    clear: "Limpar",
    hidePdf: "Agochar PDF",
    showPdf: "Ver PDF",
  },
  home: {
    badge: "Vue 3 · Pinia · Vite · Ollama",
    uploadBtn: "Sobe o teu primeiro PDF →",
    features: {
      chat: {
        title: "Chat Intelixente",
        desc: "Fai preguntas sobre o documento en linguaxe natural",
      },
      extract: {
        title: "Extracción",
        desc: "Resumos, puntos clave, entidades, táboas nun clic",
      },
      schema: {
        title: "Esquematizar",
        desc: "Converte calquera extracción nun esquema visual interactivo",
      },
      viewer: {
        title: "Visor PDF",
        desc: "Le o documento ao lado mentres chatea",
      },
      download: {
        title: "Descargar",
        desc: "Exporta todo como Markdown ou PDF imprimible",
      },
      private: {
        title: "Privado e Gratis",
        desc: "Ollama llama3.2 local. Sen APIs externas, sen custos",
      },
    },
  },
  sidebar: {
    deleteConfirm: "¿Eliminar documento?",
    deleted: "Documento eliminado",
  },
  chat: {
    placeholder: "Fai unha pregunta sobre o documento...",
    welcome: "Ola! Estou listo para responder sobre",
    quick: [
      "📋 Resume este documento",
      "🎯 Cales son os puntos clave?",
      "💡 Que conclusións se poden sacar?",
      "📅 Extrae datas e datos importantes",
    ],
    cleared: "Chat limpado",
    clearConfirm: "¿Limpar a conversa?",
  },
  extract: {
    title: "Extraer Información",
    btn: "Extraer →",
    extracting: "Extraendo con llama3.2...",
    empty: "Selecciona un tipo e preme Extraer",
    types: {
      summary: "Resumo",
      keypoints: "Puntos Clave",
      entities: "Entidades",
      tables: "Táboas",
      custom: "Personalizado",
    },
    customPlaceholder: "Describe o que queres extraer...",
    schema: "Esquematizar",
    schemaGenerating: "Xerando...",
    downloadMd: "MD",
    downloadPdf: "PDF",
    schemaHint: "Fai clic nas seccións para expandir/colapsar",
    mdDownloaded: "Markdown descargado!",
    pdfReady: "PDF listo para imprimir!",
    errorDownload: "Erro ao descargar",
  },
  upload: {
    uploading: "Subindo {name}...",
    success: "{name} subido!",
    onlyPdf: "Só se aceptan PDFs",
  },
  pdf: { loading: "Cargando PDF..." },
  confirm: { accept: "Aceptar", cancel: "Cancelar" },
};
