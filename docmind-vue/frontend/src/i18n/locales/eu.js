export default {
  app: {
    name: "DocMind",
    tagline: "Txateatu zure PDFekin. %100 lokala, %100 doan.",
  },
  nav: { uploadPdf: "PDF igo", library: "Liburutegia" },
  topbar: {
    pdf: "PDF",
    extract: "Erauzi",
    export: "Esportatu",
    clear: "Garbitu",
    hidePdf: "PDF ezkutatu",
    showPdf: "PDF ikusi",
  },
  home: {
    badge: "Vue 3 · Pinia · Vite · Ollama",
    uploadBtn: "Igo zure lehen PDFa →",
    features: {
      chat: {
        title: "Txat Adimenduna",
        desc: "Egin galderak dokumentuari hizkuntza naturalean",
      },
      extract: {
        title: "Erauzketa",
        desc: "Laburpenak, gako-puntuak, entitateak, taulak klik batean",
      },
      schema: {
        title: "Eskematizatu",
        desc: "Edozein erauzketa eskema bisual interaktibo bihurtu",
      },
      viewer: {
        title: "PDF Ikustailea",
        desc: "Irakurri dokumentua txateatu bitartean",
      },
      download: {
        title: "Deskargatu",
        desc: "Esportatu dena Markdown edo inprimagarri PDF gisa",
      },
      private: {
        title: "Pribatua eta Doan",
        desc: "Ollama llama3.2 lokala. API kanporik gabe, kosturik gabe",
      },
    },
  },
  sidebar: {
    deleteConfirm: "Dokumentua ezabatu?",
    deleted: "Dokumentua ezabatuta",
  },
  chat: {
    placeholder: "Egin galdera bat dokumentuari buruz...",
    welcome: "Kaixo! Prest nago erantzuteko honi buruz",
    quick: [
      "📋 Laburtu dokumentu hau",
      "🎯 Zeintzuk dira gako-puntuak?",
      "💡 Zer ondorio atera daitezke?",
      "📅 Erauzi datak eta datu garrantzitsuak",
    ],
    cleared: "Txata garbituta",
    clearConfirm: "Elkarrizketa garbitu?",
  },
  extract: {
    title: "Informazioa Erauzi",
    btn: "Erauzi →",
    extracting: "llama3.2rekin erauzten...",
    empty: "Hautatu mota bat eta sakatu Erauzi",
    types: {
      summary: "Laburpena",
      keypoints: "Gako-puntuak",
      entities: "Entitateak",
      tables: "Taulak",
      custom: "Pertsonalizatua",
    },
    customPlaceholder: "Deskribatu zer erauzi nahi duzun...",
    schema: "Eskematizatu",
    schemaGenerating: "Sortzen...",
    downloadMd: "MD",
    downloadPdf: "PDF",
    schemaHint: "Sakatu ataletan zabaldu/tolestu",
    mdDownloaded: "Markdown deskargatuta!",
    pdfReady: "PDFa inprimatzeko prest!",
    errorDownload: "Deskarga errorea",
  },
  upload: {
    uploading: "{name} igotzen...",
    success: "{name} igota!",
    onlyPdf: "PDFak soilik onartzen dira",
  },
  pdf: { loading: "PDFa kargatzen..." },
  confirm: { accept: "Onartu", cancel: "Utzi" },
};
