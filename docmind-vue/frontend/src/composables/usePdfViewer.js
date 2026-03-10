import { ref, nextTick } from 'vue'

export function usePdfViewer()
{
  let PDF_DOC_RAW         = null
  const CURRENT_PAGE      = ref(1)
  const ZOOM              = ref(1.2)
  const LOADING           = ref(false)
  const CANVAS_REF        = ref(null)
  const TOTAL_PAGES_COUNT = ref(0)

  async function waitForPdfJs()
  {
    let ATTEMPTS = 0
    while (!window.pdfjsLib && ATTEMPTS < 30)
    {
      await new Promise(function (RESOLVE) { setTimeout(RESOLVE, 100) })
      ATTEMPTS++
    }
  }

  async function waitForCanvas()
  {
    let ATTEMPTS = 0
    while (!CANVAS_REF.value && ATTEMPTS < 20)
    {
      await new Promise(function (RESOLVE) { setTimeout(RESOLVE, 50) })
      ATTEMPTS++
    }
  }

  async function loadPdf(URL)
  {
    LOADING.value         = true
    PDF_DOC_RAW           = null
    TOTAL_PAGES_COUNT.value = 0

    await waitForPdfJs()

    if (!window.pdfjsLib)
    {
      console.error('PDF.js no disponible')
      LOADING.value = false
      return
    }

    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'

    try
    {
      PDF_DOC_RAW             = await window.pdfjsLib.getDocument(URL).promise
      CURRENT_PAGE.value      = 1
      TOTAL_PAGES_COUNT.value = PDF_DOC_RAW.numPages
      await nextTick()
      await renderPage()
    }
    catch (ERROR)
    {
      console.error('PDF load error:', ERROR)
    }
    finally
    {
      LOADING.value = false
    }
  }

  async function renderPage()
  {
    if (!PDF_DOC_RAW)
    {
      return
    }

    await nextTick()
    await waitForCanvas()

    if (!CANVAS_REF.value)
    {
      console.warn('Canvas no encontrado')
      return
    }

    try
    {
      const PAGE     = await PDF_DOC_RAW.getPage(CURRENT_PAGE.value)
      const VIEWPORT = PAGE.getViewport({ scale: ZOOM.value })
      const CANVAS   = CANVAS_REF.value
      const CTX      = CANVAS.getContext('2d')

      CANVAS.height = VIEWPORT.height
      CANVAS.width  = VIEWPORT.width

      await PAGE.render({ canvasContext: CTX, viewport: VIEWPORT }).promise
    }
    catch (ERROR)
    {
      console.error('Render error:', ERROR)
    }
  }

  function prevPage()
  {
    if (CURRENT_PAGE.value > 1)
    {
      CURRENT_PAGE.value--
      renderPage()
    }
  }

  function nextPage()
  {
    if (PDF_DOC_RAW && CURRENT_PAGE.value < PDF_DOC_RAW.numPages)
    {
      CURRENT_PAGE.value++
      renderPage()
    }
  }

  function zoomIn()
  {
    ZOOM.value = Math.min(3, +(ZOOM.value + 0.2).toFixed(1))
    renderPage()
  }

  function zoomOut()
  {
    ZOOM.value = Math.max(0.5, +(ZOOM.value - 0.2).toFixed(1))
    renderPage()
  }

  function totalPages()
  {
    return TOTAL_PAGES_COUNT.value
  }

  function zoomLabel()
  {
    return Math.round(ZOOM.value * 100) + '%'
  }

  return {
    canvasRef:   CANVAS_REF,
    currentPage: CURRENT_PAGE,
    loading:     LOADING,
    loadPdf,
    renderPage,
    prevPage,
    nextPage,
    zoomIn,
    zoomOut,
    totalPages,
    zoomLabel,
  }
}