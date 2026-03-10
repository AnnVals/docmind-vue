export default {
  app: {
    name: "DocMind",
    tagline: "Converse com seus PDFs. 100% local, 100% gratuito.",
  },
  nav: { uploadPdf: "Enviar PDF", library: "Biblioteca" },
  topbar: {
    pdf: "PDF",
    extract: "Extrair",
    export: "Exportar",
    clear: "Limpar",
    hidePdf: "Ocultar PDF",
    showPdf: "Ver PDF",
  },
  home: {
    badge: "Vue 3 · Pinia · Vite · Ollama",
    uploadBtn: "Envie seu primeiro PDF →",
    features: {
      chat: {
        title: "Chat Inteligente",
        desc: "Faça perguntas sobre o documento em linguagem natural",
      },
      extract: {
        title: "Extração",
        desc: "Resumos, pontos-chave, entidades, tabelas em um clique",
      },
      schema: {
        title: "Esquematizar",
        desc: "Converta qualquer extração em esquema visual interativo",
      },
      viewer: {
        title: "Visualizador PDF",
        desc: "Leia o documento lado a lado enquanto conversa",
      },
      download: {
        title: "Baixar",
        desc: "Exporte tudo como Markdown ou PDF imprimível",
      },
      private: {
        title: "Privado & Grátis",
        desc: "Ollama llama3.2 local. Sem APIs externas, sem custos",
      },
    },
  },
  sidebar: {
    deleteConfirm: "Eliminar documento?",
    deleted: "Documento eliminado",
  },
  chat: {
    placeholder: "Faça uma pergunta sobre o documento...",
    welcome: "Olá! Pronto para responder sobre",
    quick: [
      "📋 Resuma este documento",
      "🎯 Quais são os pontos-chave?",
      "💡 Que conclusões podem ser tiradas?",
      "📅 Extraia datas e dados importantes",
    ],
    cleared: "Chat limpo",
    clearConfirm: "Limpar conversa?",
  },
  extract: {
    title: "Extrair Informações",
    btn: "Extrair →",
    extracting: "Extraindo com llama3.2...",
    empty: "Selecione um tipo e pressione Extrair",
    types: {
      summary: "Resumo",
      keypoints: "Pontos-chave",
      entities: "Entidades",
      tables: "Tabelas",
      custom: "Personalizado",
    },
    customPlaceholder: "Descreva o que quer extrair...",
    schema: "Esquematizar",
    schemaGenerating: "Gerando...",
    downloadMd: "MD",
    downloadPdf: "PDF",
    schemaHint: "Clique nas seções para expandir/recolher",
    mdDownloaded: "Markdown baixado!",
    pdfReady: "PDF pronto para imprimir!",
    errorDownload: "Erro ao baixar",
  },
  upload: {
    uploading: "Enviando {name}...",
    success: "{name} enviado!",
    onlyPdf: "Apenas PDFs são aceitos",
  },
  pdf: { loading: "Carregando PDF..." },
  confirm: { accept: "Confirmar", cancel: "Cancelar" },
};
