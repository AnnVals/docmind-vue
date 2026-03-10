export default {
  app: {
    name: "DocMind",
    tagline: "Chatte mit deinen PDFs. 100% lokal, 100% kostenlos.",
  },
  nav: { uploadPdf: "PDF hochladen", library: "Bibliothek" },
  topbar: {
    pdf: "PDF",
    extract: "Extrahieren",
    export: "Exportieren",
    clear: "Löschen",
    hidePdf: "PDF ausblenden",
    showPdf: "PDF anzeigen",
  },
  home: {
    badge: "Vue 3 · Pinia · Vite · Ollama",
    uploadBtn: "Erstes PDF hochladen →",
    features: {
      chat: {
        title: "Intelligenter Chat",
        desc: "Stelle Fragen zum Dokument in natürlicher Sprache",
      },
      extract: {
        title: "Extraktion",
        desc: "Zusammenfassungen, Schlüsselpunkte, Entitäten, Tabellen per Klick",
      },
      schema: {
        title: "Schematisieren",
        desc: "Verwandle jede Extraktion in ein interaktives Schema",
      },
      viewer: { title: "PDF-Viewer", desc: "Lese das Dokument neben dem Chat" },
      download: {
        title: "Herunterladen",
        desc: "Exportiere alles als Markdown oder druckbares PDF",
      },
      private: {
        title: "Privat & Kostenlos",
        desc: "Ollama llama3.2 lokal. Keine externen APIs, keine Kosten",
      },
    },
  },
  sidebar: { deleteConfirm: "Dokument löschen?", deleted: "Dokument gelöscht" },
  chat: {
    placeholder: "Stelle eine Frage zum Dokument...",
    welcome: "Hallo! Bereit, Fragen zu beantworten über",
    quick: [
      "📋 Fasse dieses Dokument zusammen",
      "🎯 Was sind die Schlüsselpunkte?",
      "💡 Welche Schlussfolgerungen kann man ziehen?",
      "📅 Extrahiere Daten und wichtige Informationen",
    ],
    cleared: "Chat gelöscht",
    clearConfirm: "Gespräch löschen?",
  },
  extract: {
    title: "Informationen extrahieren",
    btn: "Extrahieren →",
    extracting: "Extraktion mit llama3.2...",
    empty: "Wähle einen Typ und drücke Extrahieren",
    types: {
      summary: "Zusammenfassung",
      keypoints: "Schlüsselpunkte",
      entities: "Entitäten",
      tables: "Tabellen",
      custom: "Benutzerdefiniert",
    },
    customPlaceholder: "Beschreibe, was du extrahieren möchtest...",
    schema: "Schematisieren",
    schemaGenerating: "Generierung...",
    downloadMd: "MD",
    downloadPdf: "PDF",
    schemaHint: "Klicke auf Abschnitte zum Aus-/Einklappen",
    mdDownloaded: "Markdown heruntergeladen!",
    pdfReady: "PDF druckbereit!",
    errorDownload: "Download-Fehler",
  },
  upload: {
    uploading: "{name} wird hochgeladen...",
    success: "{name} hochgeladen!",
    onlyPdf: "Nur PDFs werden akzeptiert",
  },
  pdf: { loading: "PDF wird geladen..." },
  confirm: { accept: "Bestätigen", cancel: "Abbrechen" },
};
