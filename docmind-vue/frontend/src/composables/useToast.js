import { ref } from 'vue'

const TOASTS = ref([])

function removeToast(ID)
{
  TOASTS.value = TOASTS.value.filter(filterOutId(ID))
}

function filterOutId(ID)
{
  return function (T) { return T.id !== ID }
}

function scheduleRemoval(ID, DURATION)
{
  setTimeout(removeToastById(ID), DURATION)
}

function removeToastById(ID)
{
  return function () { removeToast(ID) }
}

function toast(MESSAGE, TYPE, DURATION)
{
  if (TYPE === undefined)
  {
    TYPE = 'info'
  }
  if (DURATION === undefined)
  {
    DURATION = 3500
  }

  const ID = Date.now()
  TOASTS.value.push({ id: ID, message: MESSAGE, type: TYPE })
  scheduleRemoval(ID, DURATION)
}

export function useToast()
{
  return { toasts: TOASTS, toast }
}