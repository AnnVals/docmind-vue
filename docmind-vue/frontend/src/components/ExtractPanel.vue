<template>
  <Transition name="slide-right">
    <div v-if="open" class="extract-panel">
      <div class="panel-header">
        <FlaskConical :size="16" style="color:var(--accent3)" />
        <span class="panel-title">{{ $t('extract.title') }}</span>
        <button class="btn-icon" @click="emit('close')">
          <X :size="14" />
        </button>
      </div>

      <div class="type-grid">
        <button v-for="t in types" :key="t.value" class="type-btn" :class="{ active: selectedType === t.value }"
          @click="selectedType = t.value">
          <component :is="t.icon" :size="13" :stroke-width="2" />
          {{ t.label }}
        </button>
      </div>

      <Transition name="fade">
        <div v-if="selectedType === 'custom'" class="custom-area">
          <textarea v-model="customPrompt" :placeholder="$t('extract.customPlaceholder')" />
        </div>
      </Transition>

      <button class="btn-extract" :disabled="extracting" @click="doExtract">
        {{ extracting ? $t('extract.extracting') : $t('extract.btn') }}
      </button>

      <Transition name="fade">
        <div v-if="result" class="action-bar">
          <button class="action-btn schema" @click="doSchematize">
            <Loader2 v-if="schematizing" :size="13" class="spin" />
            <Network v-else :size="13" />
            {{ schematizing ? $t('extract.schemaGenerating') : $t('extract.schema') }}
          </button>
          <button class="action-btn download" @click="downloadMd">
            <FileDown :size="13" /> {{ $t('extract.downloadMd') }}
          </button>
          <button class="action-btn pdf-dl" @click="downloadPdf">
            <Download :size="13" /> {{ $t('extract.downloadPdf') }}
          </button>
        </div>
      </Transition>

      <div class="result-area">
        <div v-if="extracting" class="loading-state">
          <span>⏳</span> Procesando con llama3.2...
        </div>
        <div v-else-if="result" class="md-content" v-html="renderedResult" />
        <div v-else class="empty-result">
          <FlaskConical :size="32" :stroke-width="1" style="opacity:0.3;color:var(--accent3)" />
          <p>{{ $t('extract.empty') }}</p>
        </div>
      </div>

      <Transition name="fade">
        <div v-if="schemaOpen" class="schema-modal">
          <div class="schema-topbar">
            <Network :size="16" style="color:var(--accent2);flex-shrink:0" />
            <span class="schema-title">{{ schemaData?.title }}</span>
            <button class="btn" style="font-size:11px;display:flex;align-items:center;gap:4px"
              @click="downloadSchemaMd">
              <FileDown :size="12" /> MD
            </button>
            <button class="btn" style="font-size:11px;display:flex;align-items:center;gap:4px"
              @click="downloadSchemaPdf">
              <Download :size="12" /> PDF
            </button>
            <button class="btn-icon" @click="schemaOpen = false">
              <X :size="14" />
            </button>
          </div>
          <div class="schema-body">
            <div v-if="schematizing" class="loading-state">
              <Loader2 :size="20" class="spin" style="color:var(--accent2)" /> {{ $t('extract.schemaGenerating') }}
            </div>
            <SchemaTree v-else-if="schemaData" :node="schemaData" :root="true" />
          </div>
          <div class="schema-hint">{{ $t('extract.schemaHint') }}</div>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { marked } from 'marked'
import { API } from '@/services/api'
import { useToast } from '@/composables/useToast'
import SchemaTree from '@/components/SchemaTree.vue'
import { FileText, Target, Tag, Table2, Pencil, X, Download, FileDown, Network, Loader2, FlaskConical } from 'lucide-vue-next'

const TYPE_LABELS_PDF = {
  summary: 'Resumen',
  keypoints: 'Puntos Clave',
  entities: 'Entidades',
  tables: 'Tablas',
  custom: 'Custom',
  schematize: 'Esquema',
}

const PROPS = defineProps({
  open: Boolean,
  docId: String,
  docName: String,
})

const emit = defineEmits(['close'])
const { t } = useI18n()
const { toast } = useToast()

const TYPES = computed(function () {
  return [
    { value: 'summary', icon: FileText, label: t('extract.types.summary') },
    { value: 'keypoints', icon: Target, label: t('extract.types.keypoints') },
    { value: 'entities', icon: Tag, label: t('extract.types.entities') },
    { value: 'tables', icon: Table2, label: t('extract.types.tables') },
    { value: 'custom', icon: Pencil, label: t('extract.types.custom') },
  ]
})

const types = TYPES
const selectedType = ref('summary')
const customPrompt = ref('')
const result = ref('')
const extracting = ref(false)
const schematizing = ref(false)
const schemaOpen = ref(false)
const schemaData = ref(null)

const renderedResult = computed(function () {
  if (result.value) {
    return marked.parse(result.value)
  }
  return ''
})

async function doExtract() {
  if (!PROPS.docId) {
    return
  }
  extracting.value = true
  result.value = ''
  try {
    const DATA = await API.extract(PROPS.docId, selectedType.value, customPrompt.value)
    result.value = DATA.result
  }
  catch (ERROR) {
    toast(ERROR.message, 'error')
  }
  finally {
    extracting.value = false
  }
}

async function doSchematize() {
  if (!result.value) {
    return
  }
  schemaOpen.value = true
  schematizing.value = true
  schemaData.value = null
  try {
    const DATA = await API.schematize(PROPS.docId, result.value, PROPS.docName)
    schemaData.value = DATA.schema
  }
  catch (ERROR) {
    toast(ERROR.message, 'error')
  }
  finally {
    schematizing.value = false
  }
}

async function downloadMd() {
  if (!result.value) {
    return
  }
  try {
    const RES = await API.exportExtract(PROPS.docId, result.value, selectedType.value, PROPS.docName)
    const BLOB = await RES.blob()
    triggerDownload(BLOB, 'extraccion-' + selectedType.value + '-' + Date.now() + '.md')
    toast(t('extract.mdDownloaded'), 'success')
  }
  catch {
    toast(t('extract.errorDownload'), 'error')
  }
}

function downloadPdf() {
  if (!result.value) {
    return
  }
  openPrintWindow(result.value, selectedType.value, PROPS.docName)
}

function downloadSchemaMd() {
  if (!schemaData.value) {
    return
  }
  const MD = schemaToMd(schemaData.value, 0)
  const HEADER = '# 🗂️ ' + schemaData.value.title + '\n\nGenerado: ' + new Date().toLocaleString('es-ES') + '\n\n---\n\n'
  const BLOB = new Blob([HEADER + MD], { type: 'text/markdown' })
  triggerDownload(BLOB, 'esquema-' + Date.now() + '.md')
  toast(t('extract.mdDownloaded'), 'success')
}

function downloadSchemaPdf() {
  if (!schemaData.value) {
    return
  }
  const MD = schemaToMd(schemaData.value, 0)
  openPrintWindow(MD, 'schematize', schemaData.value.title)
}

function schemaToMd(NODE, DEPTH) {
  const HASHES = '#'.repeat(Math.min(DEPTH + 2, 6))
  const ICON = NODE.icon || ''
  let MD = HASHES + ' ' + ICON + ' ' + NODE.title + '\n'

  if (NODE.summary) {
    MD += '> ' + NODE.summary + '\n\n'
  }
  if (NODE.detail) {
    MD += '_' + NODE.detail + '_\n\n'
  }

  const CHILDREN = NODE.children || []
  for (const CHILD of CHILDREN) {
    MD += schemaToMd(CHILD, DEPTH + 1)
  }

  return MD
}

function triggerDownload(BLOB, FILENAME) {
  const URL_OBJ = URL.createObjectURL(BLOB)
  const A = document.createElement('a')
  A.href = URL_OBJ
  A.download = FILENAME
  A.click()
  URL.revokeObjectURL(URL_OBJ)
}

function openPrintWindow(MD_TEXT, TYPE, NAME) {
  const LABEL = TYPE_LABELS_PDF[TYPE] || 'Extracción'
  const HTML =
    '<!DOCTYPE html><html><head><meta charset="UTF-8"/><title>' + LABEL + ' - ' + NAME + '</title>' +
    '<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400;600;700&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet"/>' +
    '<style>' +
    '*{box-sizing:border-box;margin:0;padding:0}' +
    'body{font-family:\'Source Serif 4\',Georgia,serif;color:#1a1a2e;padding:48px;max-width:800px;margin:0 auto}' +
    '.cover{text-align:center;padding:40px 0 32px;border-bottom:3px solid #00b4d8;margin-bottom:32px}' +
    '.tag{font-family:\'JetBrains Mono\',monospace;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#7c3aed;margin-bottom:8px}' +
    'h1.main{font-size:28px;color:#0a0a23;margin-bottom:6px}' +
    '.meta{font-family:\'JetBrains Mono\',monospace;font-size:11px;color:#999}' +
    '.badge{display:inline-block;background:#0a0a23;color:#00e5ff;padding:4px 12px;border-radius:20px;font-family:\'JetBrains Mono\',monospace;font-size:11px;margin-top:12px}' +
    'h1,h2,h3{font-family:\'Source Serif 4\',serif;color:#0a0a23;margin:20px 0 8px}' +
    'h1{font-size:20px;border-bottom:2px solid #e0e0f0;padding-bottom:6px}' +
    'h2{font-size:17px;color:#1a1a6e}h3{font-size:14px}' +
    'p{line-height:1.8;margin-bottom:10px;font-size:14px}' +
    'ul,ol{padding-left:20px;margin-bottom:12px}li{margin-bottom:5px;font-size:14px;line-height:1.7}' +
    'code{font-family:\'JetBrains Mono\',monospace;background:#f0f0f8;padding:2px 5px;border-radius:4px;font-size:12px;color:#7c3aed}' +
    'pre{background:#f0f0f8;padding:12px;border-radius:8px;margin:12px 0;border-left:4px solid #7c3aed}' +
    'table{width:100%;border-collapse:collapse;margin:14px 0;font-size:13px}' +
    'th{background:#0a0a23;color:#00e5ff;padding:7px 10px;text-align:left;font-family:\'JetBrains Mono\',monospace;font-size:12px}' +
    'td{padding:7px 10px;border-bottom:1px solid #e0e0f0}tr:nth-child(even) td{background:#f8f8ff}' +
    'strong{color:#0a0a23}blockquote{border-left:4px solid #00b4d8;padding:8px 14px;margin:12px 0;background:#f0faff;font-style:italic}' +
    '.footer{margin-top:48px;padding-top:14px;border-top:1px solid #e0e0f0;font-family:\'JetBrains Mono\',monospace;font-size:10px;color:#aaa;text-align:center}' +
    '</style></head><body>' +
    '<div class="cover">' +
    '<div class="tag">DocMind AI</div>' +
    '<h1 class="main">' + LABEL + '</h1>' +
    '<div style="font-size:14px;color:#555;margin-bottom:4px">' + NAME + '</div>' +
    '<div class="meta">Generado el ' + new Date().toLocaleString('es-ES') + '</div>' +
    '<div class="badge">⚡ Ollama llama3.2 · Local · Gratuito</div>' +
    '</div>' +
    marked.parse(MD_TEXT) +
    '<div class="footer">DocMind · Ollama llama3.2 · ' + new Date().toLocaleDateString('es-ES') + '</div>' +
    '</body></html>'

  const WIN = window.open('', '_blank')
  WIN.document.write(HTML)
  WIN.document.close()
  setTimeout(function () { WIN.print() }, 700)
  toast(t('extract.pdfReady'), 'success')
}
</script>

<style scoped>
.extract-panel {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 460px;
  background: var(--surface);
  border-left: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  z-index: 50;
  box-shadow: -8px 0 32px rgba(0, 0, 0, 0.5);
}

.panel-header {
  padding: 14px 16px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.panel-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 15px;
  flex: 1;
}

.type-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 12px 14px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.type-btn {
  padding: 5px 11px;
  border-radius: 8px;
  border: 1px solid var(--border2);
  background: var(--surface2);
  color: var(--text2);
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s;
}

.type-btn:hover,
.type-btn.active {
  border-color: var(--accent3);
  color: var(--accent3);
  background: rgba(245, 158, 11, 0.08);
}

.custom-area {
  padding: 10px 14px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.custom-area textarea {
  width: 100%;
  background: var(--surface2);
  border: 1px solid var(--border2);
  border-radius: 8px;
  padding: 9px;
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 12px;
  resize: none;
  height: 75px;
  outline: none;
  transition: border-color 0.2s;
}

.custom-area textarea:focus {
  border-color: var(--accent3);
}

.btn-extract {
  margin: 10px 14px;
  padding: 10px;
  border-radius: 10px;
  flex-shrink: 0;
  background: linear-gradient(135deg, var(--accent3), #d97706);
  border: none;
  color: #000;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-extract:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(245, 158, 11, 0.4);
}

.btn-extract:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.action-bar {
  display: flex;
  gap: 6px;
  padding: 8px 14px;
  border-bottom: 1px solid var(--border);
  flex-shrink: 0;
}

.action-btn {
  flex: 1;
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid var(--border2);
  background: var(--surface2);
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  color: var(--text2);
}

.action-btn.schema {
  border-color: var(--accent2);
  color: var(--accent2);
}

.action-btn.schema:hover {
  background: rgba(124, 58, 237, 0.1);
}

.action-btn.download {
  border-color: var(--success);
  color: var(--success);
}

.action-btn.download:hover {
  background: rgba(16, 185, 129, 0.1);
}

.action-btn.pdf-dl {
  border-color: var(--accent3);
  color: var(--accent3);
}

.action-btn.pdf-dl:hover {
  background: rgba(245, 158, 11, 0.1);
}

.result-area {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.loading-state {
  display: flex;
  gap: 8px;
  align-items: center;
  color: var(--text2);
  font-size: 13px;
}

.empty-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: var(--text3);
  padding: 40px 0;
  font-size: 13px;
}

.empty-result span {
  font-size: 28px;
  opacity: 0.4;
}

.schema-modal {
  position: absolute;
  inset: 0;
  background: var(--surface);
  display: flex;
  flex-direction: column;
  z-index: 60;
}

.schema-topbar {
  height: 50px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  padding: 0 14px;
  gap: 8px;
  flex-shrink: 0;
}

.schema-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 14px;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.schema-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.schema-hint {
  padding: 10px 14px;
  font-size: 11px;
  color: var(--text3);
  text-align: center;
  border-top: 1px solid var(--border);
  flex-shrink: 0;
}

.spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>