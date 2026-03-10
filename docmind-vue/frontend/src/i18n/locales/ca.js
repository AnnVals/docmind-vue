export default {
  app: {
    name: "DocMind",
    tagline: "Xateja amb els teus PDFs. 100% local, 100% gratuït.",
  },
  nav: { uploadPdf: "Pujar PDF", library: "Biblioteca" },
  topbar: {
    pdf: "PDF",
    extract: "Extreure",
    export: "Exportar",
    clear: "Netejar",
    hidePdf: "Amagar PDF",
    showPdf: "Veure PDF",
  },
  home: {
    badge: "Vue 3 · Pinia · Vite · Ollama",
    uploadBtn: "Puja el teu primer PDF →",
    features: {
      chat: {
        title: "Xat Intel·ligent",
        desc: "Fes preguntes sobre el document en llenguatge natural",
      },
      extract: {
        title: "Extracció",
        desc: "Resums, punts clau, entitats, taules en un clic",
      },
      schema: {
        title: "Esquematitzar",
        desc: "Converteix qualsevol extracció en un esquema visual interactiu",
      },
      viewer: {
        title: "Visor PDF",
        desc: "Llegeix el document al costat mentre xategues",
      },
      download: {
        title: "Descarregar",
        desc: "Exporta tot com a Markdown o PDF imprimible",
      },
      private: {
        title: "Privat i Gratuït",
        desc: "Ollama llama3.2 local. Sense APIs externes, sense costos",
      },
    },
  },
  sidebar: {
    deleteConfirm: "Eliminar document?",
    deleted: "Document eliminat",
  },
  chat: {
    placeholder: "Fes una pregunta sobre el document...",
    welcome: "Hola! Estic preparat per respondre sobre",
    quick: [
      "📋 Resumeix aquest document",
      "🎯 Quins són els punts clau?",
      "💡 Quines conclusions es poden treure?",
      "📅 Extreu dates i dades importants",
    ],
    cleared: "Xat netejat",
    clearConfirm: "Netejar la conversa?",
  },
  extract: {
    title: "Extreure Informació",
    btn: "Extreure →",
    extracting: "Extraient amb llama3.2...",
    empty: "Selecciona un tipus i prem Extreure",
    types: {
      summary: "Resum",
      keypoints: "Punts Clau",
      entities: "Entitats",
      tables: "Taules",
      custom: "Personalitzat",
    },
    customPlaceholder: "Descriu què vols extreure...",
    schema: "Esquematitzar",
    schemaGenerating: "Generant...",
    downloadMd: "MD",
    downloadPdf: "PDF",
    schemaHint: "Fes clic a les seccions per expandir/col·lapsar",
    mdDownloaded: "Markdown descarregat!",
    pdfReady: "PDF llest per imprimir!",
    errorDownload: "Error en descarregar",
  },
  upload: {
    uploading: "Pujant {name}...",
    success: "{name} pujat!",
    onlyPdf: "Només s'accepten PDFs",
  },
  pdf: { loading: "Carregant PDF..." },
  confirm: { accept: "Acceptar", cancel: "Cancel·lar" },
};
