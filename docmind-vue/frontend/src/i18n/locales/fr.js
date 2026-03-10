export default {
  app: {
    name: "DocMind",
    tagline: "Chattez avec vos PDFs. 100% local, 100% gratuit.",
  },
  nav: { uploadPdf: "Importer PDF", library: "Bibliothèque" },
  topbar: {
    pdf: "PDF",
    extract: "Extraire",
    export: "Exporter",
    clear: "Effacer",
    hidePdf: "Masquer PDF",
    showPdf: "Voir PDF",
  },
  home: {
    badge: "Vue 3 · Pinia · Vite · Ollama",
    uploadBtn: "Importez votre premier PDF →",
    features: {
      chat: {
        title: "Chat Intelligent",
        desc: "Posez des questions sur le document en langage naturel",
      },
      extract: {
        title: "Extraction",
        desc: "Résumés, points clés, entités, tableaux en un clic",
      },
      schema: {
        title: "Schématiser",
        desc: "Transformez toute extraction en schéma visuel interactif",
      },
      viewer: {
        title: "Visionneur PDF",
        desc: "Lisez le document côte à côte pendant le chat",
      },
      download: {
        title: "Télécharger",
        desc: "Exportez tout en Markdown ou PDF imprimable",
      },
      private: {
        title: "Privé & Gratuit",
        desc: "Ollama llama3.2 local. Sans API externes, sans coûts",
      },
    },
  },
  sidebar: {
    deleteConfirm: "Supprimer le document ?",
    deleted: "Document supprimé",
  },
  chat: {
    placeholder: "Posez une question sur le document...",
    welcome: "Bonjour ! Prêt à répondre sur",
    quick: [
      "📋 Résume ce document",
      "🎯 Quels sont les points clés ?",
      "💡 Quelles conclusions peut-on tirer ?",
      "📅 Extrait les dates et données importantes",
    ],
    cleared: "Chat effacé",
    clearConfirm: "Effacer la conversation ?",
  },
  extract: {
    title: "Extraire des Informations",
    btn: "Extraire →",
    extracting: "Extraction avec llama3.2...",
    empty: "Sélectionnez un type et appuyez sur Extraire",
    types: {
      summary: "Résumé",
      keypoints: "Points Clés",
      entities: "Entités",
      tables: "Tableaux",
      custom: "Personnalisé",
    },
    customPlaceholder: "Décrivez ce que vous voulez extraire...",
    schema: "Schématiser",
    schemaGenerating: "Génération...",
    downloadMd: "MD",
    downloadPdf: "PDF",
    schemaHint: "Cliquez sur les sections pour développer/réduire",
    mdDownloaded: "Markdown téléchargé !",
    pdfReady: "PDF prêt à imprimer !",
    errorDownload: "Erreur de téléchargement",
  },
  upload: {
    uploading: "Importation de {name}...",
    success: "{name} importé !",
    onlyPdf: "Seuls les PDFs sont acceptés",
  },
  pdf: { loading: "Chargement du PDF..." },
  confirm: { accept: "Confirmer", cancel: "Annuler" },
};
