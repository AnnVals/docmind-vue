const BASE = '/api'

function isFormData(BODY)
{
  return BODY instanceof FormData
}

function buildHeaders(BODY)
{
  if (isFormData(BODY))
  {
    return {}
  }
  return { 'Content-Type': 'application/json' }
}

function buildBody(BODY)
{
  if (isFormData(BODY))
  {
    return BODY
  }
  if (BODY)
  {
    return JSON.stringify(BODY)
  }
  return undefined
}

function buildOptions(METHOD, BODY)
{
  return {
    method:  METHOD,
    headers: buildHeaders(BODY),
    body:    buildBody(BODY),
  }
}

async function parseErrorResponse(RES)
{
  try
  {
    return await RES.json()
  }
  catch
  {
    return { error: RES.statusText }
  }
}

async function request(METHOD, PATH, BODY)
{
  const OPTS = buildOptions(METHOD, BODY)
  const RES  = await fetch(BASE + PATH, OPTS)

  if (!RES.ok)
  {
    const ERR = await parseErrorResponse(RES)
    throw new Error(ERR.error || 'Request failed')
  }

  return RES
}

async function toJson(RES)
{
  return RES.json()
}

async function getDocuments()
{
  const RES = await request('GET', '/documents')
  return toJson(RES)
}

async function uploadDocument(FILE)
{
  const FD = new FormData()
  FD.append('file', FILE)
  const RES = await request('POST', '/documents/upload', FD)
  return toJson(RES)
}

async function deleteDocument(ID)
{
  const RES = await request('DELETE', '/documents/' + ID)
  return toJson(RES)
}

function getDocumentFile(ID)
{
  return BASE + '/documents/' + ID + '/file'
}

async function getChatHistory(ID)
{
  const RES = await request('GET', '/documents/' + ID + '/chat')
  return toJson(RES)
}

async function sendMessage(ID, MESSAGE, HISTORY)
{
  const RES = await request('POST', '/documents/' + ID + '/chat', { message: MESSAGE, history: HISTORY })
  return toJson(RES)
}

async function clearChat(ID)
{
  const RES = await request('DELETE', '/documents/' + ID + '/chat')
  return toJson(RES)
}

function exportChat(ID)
{
  return BASE + '/documents/' + ID + '/export'
}

async function extract(ID, TYPE, CUSTOM_PROMPT)
{
  const RES = await request('POST', '/documents/' + ID + '/extract', { type: TYPE, customPrompt: CUSTOM_PROMPT })
  return toJson(RES)
}

async function schematize(ID, EXTRACTED_TEXT, DOC_NAME)
{
  const RES = await request('POST', '/documents/' + ID + '/schematize', { extractedText: EXTRACTED_TEXT, docName: DOC_NAME })
  return toJson(RES)
}

async function exportExtract(ID, CONTENT, TYPE, DOC_NAME)
{
  return request('POST', '/documents/' + ID + '/export-extract', { content: CONTENT, type: TYPE, docName: DOC_NAME })
}

async function health()
{
  const RES = await request('GET', '/health')
  return toJson(RES)
}

export const api  = {
  getDocuments,
  uploadDocument,
  deleteDocument,
  getDocumentFile,
  getChatHistory,
  sendMessage,
  clearChat,
  exportChat,
  extract,
  schematize,
  exportExtract,
  health,
}

export const API = api