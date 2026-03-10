export default {
  app: { name: "DocMind", tagline: "PDFとチャット。100%ローカル、100%無料。" },
  nav: { uploadPdf: "PDFをアップロード", library: "ライブラリ" },
  topbar: {
    pdf: "PDF",
    extract: "抽出",
    export: "エクスポート",
    clear: "クリア",
    hidePdf: "PDFを隠す",
    showPdf: "PDFを表示",
  },
  home: {
    badge: "Vue 3 · Pinia · Vite · Ollama",
    uploadBtn: "最初のPDFをアップロード →",
    features: {
      chat: {
        title: "スマートチャット",
        desc: "自然言語でドキュメントについて質問できます",
      },
      extract: {
        title: "情報抽出",
        desc: "要約、要点、エンティティ、表をワンクリックで",
      },
      schema: {
        title: "スキーマ化",
        desc: "抽出結果をインタラクティブなビジュアルスキーマに変換",
      },
      viewer: {
        title: "PDFビューワー",
        desc: "チャットしながらドキュメントを並べて読む",
      },
      download: {
        title: "ダウンロード",
        desc: "MarkdownまたはPDFとしてエクスポート",
      },
      private: {
        title: "プライベート＆無料",
        desc: "Ollama llama3.2ローカル。外部API不要、コストなし",
      },
    },
  },
  sidebar: {
    deleteConfirm: "ドキュメントを削除しますか？",
    deleted: "ドキュメントを削除しました",
  },
  chat: {
    placeholder: "ドキュメントについて質問してください...",
    welcome: "こんにちは！について答える準備ができています",
    quick: [
      "📋 このドキュメントを要約",
      "🎯 重要なポイントは何ですか？",
      "💡 どんな結論が得られますか？",
      "📅 日付と重要なデータを抽出",
    ],
    cleared: "チャットをクリアしました",
    clearConfirm: "会話をクリアしますか？",
  },
  extract: {
    title: "情報を抽出",
    btn: "抽出 →",
    extracting: "llama3.2で抽出中...",
    empty: "タイプを選択して抽出を押してください",
    types: {
      summary: "要約",
      keypoints: "要点",
      entities: "エンティティ",
      tables: "表",
      custom: "カスタム",
    },
    customPlaceholder: "抽出したい内容を説明してください...",
    schema: "スキーマ化",
    schemaGenerating: "生成中...",
    downloadMd: "MD",
    downloadPdf: "PDF",
    schemaHint: "セクションをクリックして展開/折りたたみ",
    mdDownloaded: "Markdownをダウンロードしました！",
    pdfReady: "印刷準備完了！",
    errorDownload: "ダウンロードエラー",
  },
  upload: {
    uploading: "{name}をアップロード中...",
    success: "{name}をアップロードしました！",
    onlyPdf: "PDFのみ受け付けています",
  },
  pdf: { loading: "PDFを読み込み中..." },
  confirm: { accept: "確認", cancel: "キャンセル" },
};
