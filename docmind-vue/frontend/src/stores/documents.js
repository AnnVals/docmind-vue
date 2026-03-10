import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from '@/services/api'

function excludeId(ID)
{
  return function (D) { return D.id !== ID }
}

export const useDocumentStore = defineStore('documents', function ()
{
  const DOCUMENTS = ref([])
  const LOADING   = ref(false)
  const ERROR     = ref(null)

  const HAS_DOCUMENTS = computed(function ()
  {
    return DOCUMENTS.value.length > 0
  })

  async function fetchDocuments()
  {
    LOADING.value = true
    ERROR.value   = null
    try
    {
      DOCUMENTS.value = await api.getDocuments()
    }
    catch (E)
    {
      ERROR.value = E.message
    }
    finally
    {
      LOADING.value = false
    }
  }

  async function uploadDocument(FILE)
  {
    const DATA = await api.uploadDocument(FILE)
    if (DATA.success)
    {
      await fetchDocuments()
      return DATA.document
    }
    throw new Error(DATA.error)
  }

  async function deleteDocument(ID)
  {
    await api.deleteDocument(ID)
    DOCUMENTS.value = DOCUMENTS.value.filter(excludeId(ID))
  }

  return {
    documents:    DOCUMENTS,
    loading:      LOADING,
    error:        ERROR,
    hasDocuments: HAS_DOCUMENTS,
    fetchDocuments,
    uploadDocument,
    deleteDocument,
  }
})