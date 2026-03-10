<template>
  <aside class="sidebar">

    <div class="sidebar-header">
      <span class="sidebar-title">{{ $t('nav.library') }}</span>
      <button class="btn-primary btn upload-btn" @click="triggerUpload">
        <Upload :size="12" />
        {{ $t('nav.uploadPdf') }}
      </button>
    </div>

    <div class="doc-list">

      <TransitionGroup name="slide-up" tag="div">
        <div v-for="doc in docStore.documents" :key="doc.id" class="doc-item" :class="{ active: isActiveDoc(doc.id) }"
          @click="selectDoc(doc)">
          <div class="doc-icon">
            <FileIcon :size="18" :stroke-width="1.5" />
          </div>

          <div class="doc-info">
            <div class="doc-name">{{ doc.name }}</div>
            <div class="doc-meta">
              <span>{{ doc.pages }}p</span>
              <span>{{ formatSize(doc.size) }}</span>
              <span>{{ formatDate(doc.uploadedAt) }}</span>
            </div>
            <div class="doc-preview">{{ doc.preview }}</div>
          </div>

          <button class="doc-delete" @click.stop="deleteDoc(doc.id)">
            <Trash2 :size="12" />
          </button>
        </div>
      </TransitionGroup>

      <div v-if="showEmptyState" class="empty-state">
        <FileIcon :size="32" :stroke-width="1" class="empty-icon" />
        <p>{{ $t('nav.uploadPdf') }}</p>
      </div>

      <div v-if="docStore.loading" class="empty-state">
        <Loader2 :size="28" :stroke-width="1.5" class="loading-icon" />
        <p>...</p>
      </div>

    </div>

    <input ref="fileInput" type="file" accept=".pdf" multiple hidden @change="onFileChange" />

  </aside>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { FileText as FileIcon, Trash2, Upload, Loader2 } from 'lucide-vue-next'
import { useDocumentStore } from '@/stores/documents'
import { useToast } from '@/composables/useToast'
import { useConfirm } from '@/composables/useConfirm'

const { t } = useI18n()
const ROUTE = useRoute()
const ROUTER = useRouter()
const DOC_STORE = useDocumentStore()
const { toast } = useToast()
const { openConfirm } = useConfirm()

const docStore = DOC_STORE
const fileInput = ref(null)

const showEmptyState = computed(function () {
  return !DOC_STORE.hasDocuments && !DOC_STORE.loading
})

function isActiveDoc(ID) {
  return ROUTE.params.id === ID
}

function formatSize(BYTES) {
  return (BYTES / 1024).toFixed(0) + ' KB'
}

function formatDate(ISO) {
  return new Date(ISO).toLocaleDateString(undefined, {
    day: '2-digit',
    month: 'short',
  })
}

function triggerUpload() {
  if (fileInput.value) {
    fileInput.value.click()
  }
}

function selectDoc(DOC) {
  ROUTER.push({ name: 'chat', params: { id: DOC.id } })
}

async function deleteDoc(ID) {
  const CONFIRMED = await openConfirm(t('sidebar.deleteConfirm'))
  if (!CONFIRMED) {
    return
  }

  await DOC_STORE.deleteDocument(ID)

  const WAS_ACTIVE = ROUTE.params.id === ID
  if (WAS_ACTIVE) {
    ROUTER.push({ name: 'home' })
  }

  toast(t('sidebar.deleted'), 'success')
}

async function onFileChange(EVENT) {
  const FILES = Array.from(EVENT.target.files)

  for (const FILE of FILES) {
    const IS_PDF = FILE.name.endsWith('.pdf')
    if (!IS_PDF) {
      toast(t('upload.onlyPdf'), 'error')
      continue
    }

    toast(t('upload.uploading', { name: FILE.name }))

    try {
      const DOC = await DOC_STORE.uploadDocument(FILE)
      toast(t('upload.success', { name: FILE.name }), 'success')
      ROUTER.push({ name: 'chat', params: { id: DOC.id } })
    }
    catch (ERROR) {
      toast(ERROR.message, 'error')
    }
  }

  EVENT.target.value = ''
}
</script>

<style scoped>
.sidebar {
  width: 272px;
  flex-shrink: 0;
  background: var(--surface);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.sidebar-header {
  padding: 14px 12px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.sidebar-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 11px;
  color: var(--text3);
  text-transform: uppercase;
  letter-spacing: 2px;
}

.upload-btn {
  padding: 6px 12px;
  font-size: 11px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.doc-list {
  flex: 1;
  overflow-y: auto;
  padding: 6px;
}

.doc-item {
  display: flex;
  gap: 10px;
  padding: 10px;
  border-radius: 10px;
  cursor: pointer;
  border: 1px solid transparent;
  margin-bottom: 3px;
  transition: all 0.18s;
  position: relative;
}

.doc-item:hover {
  background: var(--surface2);
  border-color: var(--border2);
}

.doc-item.active {
  background: var(--surface2);
  border-color: var(--accent);
  box-shadow: var(--glow);
}

.doc-icon {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--text3);
}

.doc-info {
  flex: 1;
  overflow: hidden;
}

.doc-name {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 13px;
  color: var(--text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.doc-meta {
  display: flex;
  gap: 8px;
  font-size: 10px;
  color: var(--text3);
  margin: 3px 0;
}

.doc-preview {
  font-size: 11px;
  color: var(--text2);
  line-height: 1.4;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
}

.doc-delete {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
  border-radius: 5px;
  border: 1px solid var(--border2);
  background: var(--surface3);
  color: var(--text3);
  cursor: pointer;
  display: none;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
}

.doc-item:hover .doc-delete {
  display: flex;
}

.doc-delete:hover {
  border-color: var(--danger);
  color: var(--danger);
}

.empty-state {
  padding: 32px 16px;
  text-align: center;
  color: var(--text3);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.empty-state p {
  font-size: 12px;
  line-height: 1.7;
}

.empty-icon {
  opacity: 0.2;
  margin-bottom: 10px;
}

.loading-icon {
  opacity: 0.4;
  margin-bottom: 10px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>