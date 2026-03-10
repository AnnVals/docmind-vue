export default {
  app: {
    name: "DocMind",
    tagline: "Chat with your PDFs. 100% local, 100% free.",
  },
  nav: { uploadPdf: "Upload PDF", library: "Library" },
  topbar: {
    pdf: "PDF",
    extract: "Extract",
    export: "Export",
    clear: "Clear",
    hidePdf: "Hide PDF",
    showPdf: "Show PDF",
  },
  home: {
    badge: "Vue 3 · Pinia · Vite · Ollama",
    uploadBtn: "Upload your first PDF →",
    features: {
      chat: {
        title: "Smart Chat",
        desc: "Ask anything about the document in natural language",
      },
      extract: {
        title: "Extraction",
        desc: "Summaries, key points, entities, tables in one click",
      },
      schema: {
        title: "Schematize",
        desc: "Turn any extraction into an interactive visual schema",
      },
      viewer: {
        title: "PDF Viewer",
        desc: "Read the document side by side while you chat",
      },
      download: {
        title: "Download",
        desc: "Export everything as Markdown or printable PDF",
      },
      private: {
        title: "Private & Free",
        desc: "Ollama llama3.2 local. No external APIs, no costs",
      },
    },
  },
  sidebar: { deleteConfirm: "Delete document?", deleted: "Document deleted" },
  chat: {
    placeholder: "Ask something about the document...",
    welcome: "Hello! Ready to answer questions about",
    quick: [
      "📋 Summarize this document",
      "🎯 What are the key points?",
      "💡 What conclusions can be drawn?",
      "📅 Extract dates and important data",
    ],
    cleared: "Chat cleared",
    clearConfirm: "Clear conversation?",
  },
  extract: {
    title: "Extract Information",
    btn: "Extract →",
    extracting: "Extracting with llama3.2...",
    empty: "Select a type and press Extract",
    types: {
      summary: "Summary",
      keypoints: "Key Points",
      entities: "Entities",
      tables: "Tables",
      custom: "Custom",
    },
    customPlaceholder: "Describe what you want to extract...",
    schema: "Schematize",
    schemaGenerating: "Generating...",
    downloadMd: "MD",
    downloadPdf: "PDF",
    schemaHint: "Click sections to expand/collapse",
    mdDownloaded: "Markdown downloaded!",
    pdfReady: "PDF ready to print!",
    errorDownload: "Download error",
  },
  upload: {
    uploading: "Uploading {name}...",
    success: "{name} uploaded!",
    onlyPdf: "Only PDFs are accepted",
  },
  pdf: { loading: "Loading PDF..." },
  confirm: { accept: "Accept", cancel: "Cancel" },
};
