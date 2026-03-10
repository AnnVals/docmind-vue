export default {
  app: {
    name: "DocMind",
    tagline: "Chatta con i tuoi PDF. 100% locale, 100% gratuito.",
  },
  nav: { uploadPdf: "Carica PDF", library: "Libreria" },
  topbar: {
    pdf: "PDF",
    extract: "Estrarre",
    export: "Esportare",
    clear: "Pulire",
    hidePdf: "Nascondi PDF",
    showPdf: "Mostra PDF",
  },
  home: {
    badge: "Vue 3 · Pinia · Vite · Ollama",
    uploadBtn: "Carica il tuo primo PDF →",
    features: {
      chat: {
        title: "Chat Intelligente",
        desc: "Fai domande sul documento in linguaggio naturale",
      },
      extract: {
        title: "Estrazione",
        desc: "Riassunti, punti chiave, entità, tabelle in un clic",
      },
      schema: {
        title: "Schematizzare",
        desc: "Trasforma ogni estrazione in uno schema visivo interattivo",
      },
      viewer: {
        title: "Visualizzatore PDF",
        desc: "Leggi il documento affiancato mentre chatti",
      },
      download: {
        title: "Scaricare",
        desc: "Esporta tutto come Markdown o PDF stampabile",
      },
      private: {
        title: "Privato & Gratuito",
        desc: "Ollama llama3.2 locale. Nessuna API esterna, nessun costo",
      },
    },
  },
  sidebar: {
    deleteConfirm: "Eliminare il documento?",
    deleted: "Documento eliminato",
  },
  chat: {
    placeholder: "Fai una domanda sul documento...",
    welcome: "Ciao! Pronto a rispondere su",
    quick: [
      "📋 Riassumi questo documento",
      "🎯 Quali sono i punti chiave?",
      "💡 Che conclusioni si possono trarre?",
      "📅 Estrai date e dati importanti",
    ],
    cleared: "Chat pulita",
    clearConfirm: "Pulire la conversazione?",
  },
  extract: {
    title: "Estrarre Informazioni",
    btn: "Estrarre →",
    extracting: "Estrazione con llama3.2...",
    empty: "Seleziona un tipo e premi Estrarre",
    types: {
      summary: "Riassunto",
      keypoints: "Punti Chiave",
      entities: "Entità",
      tables: "Tabelle",
      custom: "Personalizzato",
    },
    customPlaceholder: "Descrivi cosa vuoi estrarre...",
    schema: "Schematizzare",
    schemaGenerating: "Generazione...",
    downloadMd: "MD",
    downloadPdf: "PDF",
    schemaHint: "Clicca sulle sezioni per espandere/comprimere",
    mdDownloaded: "Markdown scaricato!",
    pdfReady: "PDF pronto per la stampa!",
    errorDownload: "Errore di download",
  },
  upload: {
    uploading: "Caricamento di {name}...",
    success: "{name} caricato!",
    onlyPdf: "Sono accettati solo PDF",
  },
  pdf: { loading: "Caricamento PDF..." },
  confirm: { accept: "Conferma", cancel: "Annulla" },
};
