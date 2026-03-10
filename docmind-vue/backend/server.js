const express  = require("express");
const multer   = require("multer");
const cors     = require("cors");
const path     = require("path");
const fs       = require("fs");
const pdfParse = require("pdf-parse");

const PORT         = 3000;
const OLLAMA_URL   = "http://localhost:11434";
const OLLAMA_MODEL = "llama3.2";

const UPLOADS_DIR = path.join(__dirname, "uploads");
const DATA_DIR    = path.join(__dirname, "data");
const DB_FILE     = path.join(DATA_DIR, "documents.json");
const CHATS_FILE  = path.join(DATA_DIR, "chats.json");

const MAX_DOC_CHARS    = 80_000;
const MAX_SCHEMA_CHARS = 12_000;

const EXTRACT_PROMPTS = {
  summary:   "Genera un resumen ejecutivo completo en markdown. Incluye: titulo, puntos principales, conclusiones.",
  keypoints: "Extrae todos los puntos clave como lista numerada en markdown. Se exhaustivo.",
  entities:  "Extrae todas las entidades: personas, organizaciones, fechas, lugares, cifras. Organiza por categorias en markdown.",
  tables:    "Extrae toda la informacion tabular o estructurada. Presentala en tablas markdown.",
  custom:    null,
};

const TYPE_LABELS = {
  summary:    "Resumen",
  keypoints:  "Puntos Clave",
  entities:   "Entidades",
  tables:     "Tablas",
  custom:     "Extraccion Custom",
  schematize: "Esquema",
};

const APP = express();

APP.use(cors());
APP.use(express.json());

if (!fs.existsSync(UPLOADS_DIR))
{
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

if (!fs.existsSync(DATA_DIR))
{
  fs.mkdirSync(DATA_DIR, { recursive: true });
}


function loadDocs()
{
  if (!fs.existsSync(DB_FILE))
  {
    return [];
  }
  try
  {
    return JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  }
  catch
  {
    return [];
  }
}

function saveDocs(DOCS)
{
  fs.writeFileSync(DB_FILE, JSON.stringify(DOCS, null, 2));
}

function loadChats()
{
  if (!fs.existsSync(CHATS_FILE))
  {
    return {};
  }
  try
  {
    return JSON.parse(fs.readFileSync(CHATS_FILE, "utf8"));
  }
  catch
  {
    return {};
  }
}

function saveChats(CHATS)
{
  fs.writeFileSync(CHATS_FILE, JSON.stringify(CHATS, null, 2));
}


function multerFilename(REQ, FILE, CB)
{
  CB(null, Date.now() + "-" + FILE.originalname);
}

const STORAGE = multer.diskStorage({
  destination: UPLOADS_DIR,
  filename:    multerFilename,
});

const UPLOAD = multer({
  storage: STORAGE,
  limits:  { fileSize: 50 * 1024 * 1024 },
});


async function ollamaChat(SYSTEM_PROMPT, MESSAGES)
{
  const RESPONSE = await fetch(OLLAMA_URL + "/api/chat", {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model:    OLLAMA_MODEL,
      stream:   false,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...MESSAGES],
    }),
  });

  if (!RESPONSE.ok)
  {
    throw new Error("Ollama error: " + await RESPONSE.text());
  }

  const DATA = await RESPONSE.json();
  return DATA.message.content;
}

function truncateText(TEXT, MAX_CHARS)
{
  if (TEXT.length > MAX_CHARS)
  {
    return TEXT.substring(0, MAX_CHARS) + "\n\n[Document truncated due to length...]";
  }
  else
  {
    return TEXT;
  }
}


function parseSchemaJson(RAW_RESULT, DOC_NAME, EXTRACTED_TEXT)
{
  try
  {
    const CLEAN = RAW_RESULT
      .replace(/^[\s\S]*?(\{)/, "$1")
      .replace(/(\})[^}]*$/, "$1");
    return JSON.parse(CLEAN);
  }
  catch
  {
    return {
      title:    DOC_NAME,
      color:    "#00e5ff",
      children: [{
        id:       "1",
        title:    "Contenido",
        icon:     "📄",
        color:    "#7c3aed",
        summary:  EXTRACTED_TEXT.substring(0, 200),
        children: [],
      }],
    };
  }
}

function buildSchemaPrompt(DOC_NAME, EXTRACTED_TEXT)
{
  return (
    "Genera un esquema jerarquico del documento \"" + DOC_NAME + "\".\n\n" +
    "CONTENIDO:\n" + EXTRACTED_TEXT.substring(0, MAX_SCHEMA_CHARS) + "\n\n" +
    "Devuelve SOLO este JSON exacto, sin ningun texto adicional antes o despues:\n" +
    "{\"title\":\"Titulo\",\"children\":[{\"id\":\"1\",\"title\":\"Seccion\",\"icon\":\"📋\",\"summary\":\"Descripcion\",\"children\":[]}]}\n\n" +
    "REGLAS ESTRICTAS:\n" +
    "- El campo \"icon\" debe ser UN SOLO EMOJI UNICODE como: 📋 🎯 👤 🏢 📅 💼 🎓 🔧 💡 📊 🌍 ✅ ⚡ 🔑 📌\n" +
    "- NO uses palabras como \"tools\", \"info\", \"star\" o \"graduation_cap\" en el campo icon\n" +
    "- Crea 3-5 secciones principales relevantes al contenido\n" +
    "- Responde UNICAMENTE con el JSON, sin texto antes ni despues"
  );
}


function buildChatSystemPrompt(DOC)
{
  const DOC_TEXT = truncateText(DOC.text, MAX_DOC_CHARS);
  return (
    "Eres un asistente experto en analisis de documentos.\n" +
    "Tienes acceso al siguiente documento: \"" + DOC.name + "\"\n\n" +
    "CONTENIDO DEL DOCUMENTO:\n" + DOC_TEXT + "\n\n" +
    "INSTRUCCIONES:\n" +
    "- Responde siempre en el mismo idioma que el usuario\n" +
    "- Cita el contexto del documento cuando sea relevante\n" +
    "- Si piden extraer informacion, estructurala claramente\n" +
    "- Usa formato markdown para tus respuestas\n" +
    "- Si algo no esta en el documento, dilo claramente"
  );
}

function mapHistoryEntry(H)
{
  return { role: H.role, content: H.content };
}

function buildChatMessages(HISTORY, MESSAGE)
{
  return [
    ...HISTORY.slice(-8).map(mapHistoryEntry),
    { role: "user", content: MESSAGE },
  ];
}

function appendChatEntries(CHATS, DOC_ID, MESSAGE, ASSISTANT_MESSAGE)
{
  if (!CHATS[DOC_ID])
  {
    CHATS[DOC_ID] = [];
  }
  CHATS[DOC_ID].push(
    { role: "user",      content: MESSAGE,           timestamp: new Date().toISOString() },
    { role: "assistant", content: ASSISTANT_MESSAGE, timestamp: new Date().toISOString() }
  );
}


function formatChatEntry(MSG)
{
  let ROLE;
  if (MSG.role === "user")
  {
    ROLE = "## Usuario";
  }
  else
  {
    ROLE = "## Asistente";
  }
  const TIME = new Date(MSG.timestamp).toLocaleTimeString();
  return ROLE + " (" + TIME + ")\n\n" + MSG.content + "\n\n---\n\n";
}

function buildChatExportHeader(DOC)
{
  return (
    "# Conversacion sobre: " + DOC.name + "\n" +
    "Exportado: " + new Date().toLocaleString() + "\n" +
    "Modelo: Ollama " + OLLAMA_MODEL + " (local, gratuito)\n\n---\n\n"
  );
}


function stripDocText(DOC)
{
  return { ...DOC, text: undefined };
}

function matchesId(ID)
{
  return function (D) { return D.id === ID; };
}

function notMatchesId(ID)
{
  return function (D) { return D.id !== ID; };
}

function extractModelName(M)
{
  return M.name;
}

function buildExtractMessage(DOC_NAME, DOC_TEXT, TASK_PROMPT)
{
  return {
    role:    "user",
    content: "Documento: \"" + DOC_NAME + "\"\n\n" +
             "Contenido:\n" + DOC_TEXT + "\n\n" +
             "Tarea: " + TASK_PROMPT,
  };
}


async function handleHealth(REQ, RES)
{
  try
  {
    const RESPONSE = await fetch(OLLAMA_URL + "/api/tags");
    const DATA     = await RESPONSE.json();
    const MODELS   = DATA.models?.map(extractModelName) || [];
    RES.json({ ok: true, models: MODELS, model: OLLAMA_MODEL });
  }
  catch
  {
    RES.status(503).json({ ok: false, error: "Ollama not running. Run: ollama serve" });
  }
}

APP.get("/api/health", handleHealth);


async function handleUpload(REQ, RES)
{
  try
  {
    const { originalname, filename, path: filePath, size } = REQ.file;

    const BUFFER   = fs.readFileSync(filePath);
    const PDF_DATA = await pdfParse(BUFFER);

    const DOC = {
      id:         Date.now().toString(),
      name:       originalname,
      filename,
      size,
      pages:      PDF_DATA.numpages,
      text:       PDF_DATA.text,
      uploadedAt: new Date().toISOString(),
      preview:    PDF_DATA.text.substring(0, 300),
    };

    const DOCS = loadDocs();
    DOCS.push(DOC);
    saveDocs(DOCS);

    RES.json({ success: true, document: { ...DOC, text: undefined } });
  }
  catch (ERROR)
  {
    console.error(ERROR);
    RES.status(500).json({ error: "Error processing PDF", details: ERROR.message });
  }
}

function handleListDocuments(REQ, RES)
{
  const DOCS = loadDocs().map(stripDocText);
  RES.json(DOCS);
}

function handleDeleteDocument(REQ, RES)
{
  const { id } = REQ.params;
  let DOCS     = loadDocs();

  const DOC = DOCS.find(matchesId(id));
  if (!DOC)
  {
    return RES.status(404).json({ error: "Not found" });
  }

  const FILE_PATH = path.join(UPLOADS_DIR, DOC.filename);
  if (fs.existsSync(FILE_PATH))
  {
    fs.unlinkSync(FILE_PATH);
  }

  DOCS = DOCS.filter(notMatchesId(id));
  saveDocs(DOCS);

  const CHATS = loadChats();
  delete CHATS[id];
  saveChats(CHATS);

  RES.json({ success: true });
}

function handleGetFile(REQ, RES)
{
  const DOC = loadDocs().find(matchesId(REQ.params.id));
  if (!DOC)
  {
    return RES.status(404).json({ error: "Not found" });
  }

  const FILE_PATH = path.join(UPLOADS_DIR, DOC.filename);
  RES.setHeader("Content-Type", "application/pdf");
  RES.sendFile(FILE_PATH);
}

APP.post("/api/documents/upload",    UPLOAD.single("file"), handleUpload);
APP.get("/api/documents",            handleListDocuments);
APP.delete("/api/documents/:id",     handleDeleteDocument);
APP.get("/api/documents/:id/file",   handleGetFile);


async function handlePostChat(REQ, RES)
{
  try
  {
    const { message, history = [] } = REQ.body;

    const DOC = loadDocs().find(matchesId(REQ.params.id));
    if (!DOC)
    {
      return RES.status(404).json({ error: "Document not found" });
    }

    const SYSTEM_PROMPT     = buildChatSystemPrompt(DOC);
    const MESSAGES          = buildChatMessages(history, message);
    const ASSISTANT_MESSAGE = await ollamaChat(SYSTEM_PROMPT, MESSAGES);

    const CHATS = loadChats();
    appendChatEntries(CHATS, DOC.id, message, ASSISTANT_MESSAGE);
    saveChats(CHATS);

    RES.json({ message: ASSISTANT_MESSAGE });
  }
  catch (ERROR)
  {
    console.error(ERROR);
    RES.status(500).json({ error: "Ollama error", details: ERROR.message });
  }
}

function handleGetChat(REQ, RES)
{
  const CHATS = loadChats();
  RES.json(CHATS[REQ.params.id] || []);
}

function handleDeleteChat(REQ, RES)
{
  const CHATS = loadChats();
  CHATS[REQ.params.id] = [];
  saveChats(CHATS);
  RES.json({ success: true });
}

APP.post("/api/documents/:id/chat",   handlePostChat);
APP.get("/api/documents/:id/chat",    handleGetChat);
APP.delete("/api/documents/:id/chat", handleDeleteChat);


async function handleExtract(REQ, RES)
{
  try
  {
    const { type, customPrompt } = REQ.body;

    const DOC = loadDocs().find(matchesId(REQ.params.id));
    if (!DOC)
    {
      return RES.status(404).json({ error: "Not found" });
    }

    const DOC_TEXT    = truncateText(DOC.text, MAX_DOC_CHARS);
    const TASK_PROMPT = EXTRACT_PROMPTS[type] || customPrompt || EXTRACT_PROMPTS.summary;

    const RESULT = await ollamaChat(
      "Eres un experto en extraccion y analisis de documentos. Responde siempre en markdown.",
      [buildExtractMessage(DOC.name, DOC_TEXT, TASK_PROMPT)]
    );

    RES.json({ result: RESULT, type });
  }
  catch (ERROR)
  {
    console.error(ERROR);
    RES.status(500).json({ error: "Extraction error", details: ERROR.message });
  }
}

APP.post("/api/documents/:id/extract", handleExtract);


async function handleSchematize(REQ, RES)
{
  try
  {
    const { extractedText, docName } = REQ.body;
    if (!extractedText)
    {
      return RES.status(400).json({ error: "No text to schematize" });
    }

    const SCHEMA_PROMPT = buildSchemaPrompt(docName, extractedText);

    const RAW_RESULT = await ollamaChat(
      "Eres un experto en crear esquemas. Responde SOLO con JSON valido. Sin markdown, sin explicaciones.",
      [{ role: "user", content: SCHEMA_PROMPT }]
    );

    const SCHEMA = parseSchemaJson(RAW_RESULT, docName, extractedText);
    RES.json({ schema: SCHEMA });
  }
  catch (ERROR)
  {
    console.error(ERROR);
    RES.status(500).json({ error: "Schematize error", details: ERROR.message });
  }
}

APP.post("/api/documents/:id/schematize", handleSchematize);


function handleExportChat(REQ, RES)
{
  const DOC = loadDocs().find(matchesId(REQ.params.id));
  if (!DOC)
  {
    return RES.status(404).json({ error: "Not found" });
  }

  const HISTORY = loadChats()[REQ.params.id] || [];
  const HEADER  = buildChatExportHeader(DOC);
  const BODY    = HISTORY.map(formatChatEntry).join("");

  RES.setHeader("Content-Type", "text/markdown");
  RES.setHeader("Content-Disposition", "attachment; filename=\"chat-" + DOC.id + ".md\"");
  RES.send(HEADER + BODY);
}

function handleExportExtract(REQ, RES)
{
  try
  {
    const { content, type, docName } = REQ.body;

    const LABEL    = TYPE_LABELS[type] || "Extraccion";
    const DATE     = new Date().toLocaleString("es-ES");
    const FILENAME = LABEL.toLowerCase().replace(/ /g, "-") + "-" + Date.now() + ".md";

    const MARKDOWN =
      "# " + LABEL + ": " + docName + "\n\n" +
      "Generado el: " + DATE + "\n" +
      "Modelo: Ollama " + OLLAMA_MODEL + " (local)\n\n" +
      "---\n\n" +
      content;

    RES.setHeader("Content-Type", "text/markdown; charset=utf-8");
    RES.setHeader("Content-Disposition", "attachment; filename=\"" + FILENAME + "\"");
    RES.send(MARKDOWN);
  }
  catch (ERROR)
  {
    RES.status(500).json({ error: ERROR.message });
  }
}

APP.get("/api/documents/:id/export",          handleExportChat);
APP.post("/api/documents/:id/export-extract", handleExportExtract);


function onListen()
{
  console.log("\n🚀 DocMind corriendo en http://localhost:" + PORT);
  console.log("🤖 Modelo: Ollama " + OLLAMA_MODEL + " (GRATIS, local)");
  console.log("\n💡 Asegurate de tener Ollama corriendo: ollama serve");
  console.log("💡 Y el modelo descargado: ollama pull " + OLLAMA_MODEL + "\n");
}

APP.listen(PORT, onListen);