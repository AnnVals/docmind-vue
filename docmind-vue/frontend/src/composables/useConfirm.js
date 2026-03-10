import { ref } from 'vue'

const VISIBLE  = ref(false)
const MESSAGE  = ref('')
let RESOLVE_FN = null

function openConfirm(MSG)
{
  MESSAGE.value = MSG
  VISIBLE.value = true

  return new Promise(function (RESOLVE)
  {
    RESOLVE_FN = RESOLVE
  })
}

function confirmAccept()
{
  VISIBLE.value = false
  if (RESOLVE_FN)
  {
    RESOLVE_FN(true)
    RESOLVE_FN = null
  }
}

function confirmCancel()
{
  VISIBLE.value = false
  if (RESOLVE_FN)
  {
    RESOLVE_FN(false)
    RESOLVE_FN = null
  }
}

export function useConfirm()
{
  return {
    confirmVisible:  VISIBLE,
    confirmMessage:  MESSAGE,
    openConfirm,
    confirmAccept,
    confirmCancel,
  }
}