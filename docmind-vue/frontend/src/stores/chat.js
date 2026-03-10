import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '@/services/api'

function buildUserMessage(MESSAGE)
{
  return { role: 'user', content: MESSAGE, timestamp: new Date().toISOString() }
}

function buildAssistantMessage(CONTENT)
{
  return { role: 'assistant', content: CONTENT, timestamp: new Date().toISOString() }
}

function buildErrorMessage(ERROR)
{
  return buildAssistantMessage('❌ Error: ' + ERROR.message)
}

function extractHistoryEntry(M)
{
  return { role: M.role, content: M.content }
}

function buildRecentHistory(MESSAGES)
{
  return MESSAGES.slice(-10).map(extractHistoryEntry)
}

export const useChatStore = defineStore('chat', function ()
{
  const MESSAGES        = ref([])
  const LOADING         = ref(false)
  const CURRENT_DOC_ID  = ref(null)

  async function loadHistory(DOC_ID)
  {
    CURRENT_DOC_ID.value = DOC_ID
    const HISTORY        = await api.getChatHistory(DOC_ID)
    MESSAGES.value       = HISTORY
  }

  async function send(MESSAGE)
  {
    if (!CURRENT_DOC_ID.value)
    {
      return
    }

    LOADING.value = true
    MESSAGES.value.push(buildUserMessage(MESSAGE))

    try
    {
      const RECENT_HISTORY = buildRecentHistory(MESSAGES.value)
      const DATA           = await api.sendMessage(CURRENT_DOC_ID.value, MESSAGE, RECENT_HISTORY)
      MESSAGES.value.push(buildAssistantMessage(DATA.message))
    }
    catch (ERROR)
    {
      MESSAGES.value.push(buildErrorMessage(ERROR))
    }
    finally
    {
      LOADING.value = false
    }
  }

  async function clear()
  {
    if (!CURRENT_DOC_ID.value)
    {
      return
    }
    await api.clearChat(CURRENT_DOC_ID.value)
    MESSAGES.value = []
  }

  function reset()
  {
    MESSAGES.value       = []
    CURRENT_DOC_ID.value = null
    LOADING.value        = false
  }

  return {
    messages:     MESSAGES,
    loading:      LOADING,
    currentDocId: CURRENT_DOC_ID,
    loadHistory,
    send,
    clear,
    reset,
  }
})