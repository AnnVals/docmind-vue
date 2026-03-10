<template>
  <div class="pdf-panel">
    <div class="pdf-toolbar">
      <button class="btn-icon" style="width:28px;height:28px;font-size:13px" @click="prevPage">‹</button>
      <span class="page-info">{{ currentPage }} / {{ totalPages() }}</span>
      <button class="btn-icon" style="width:28px;height:28px;font-size:13px" @click="nextPage">›</button>
      <div class="sep" />
      <button class="btn-icon" style="width:28px;height:28px;font-size:13px" @click="zoomOut">−</button>
      <span class="zoom-label">{{ zoomLabel() }}</span>
      <button class="btn-icon" style="width:28px;height:28px;font-size:13px" @click="zoomIn">+</button>
    </div>
    <div class="pdf-content">
      <div v-if="loading" class="pdf-loading">
        <span>⏳</span>
        <p>Cargando PDF...</p>
      </div>
      <canvas ref="canvasRef" class="pdf-canvas" />
    </div>
  </div>
</template>

<script setup>
import { watch } from 'vue'
import { usePdfViewer } from '@/composables/usePdfViewer'
import { API } from '@/services/api'

const PROPS = defineProps({ docId: String })

const { canvasRef, currentPage, loading, loadPdf, prevPage, nextPage, zoomIn, zoomOut, totalPages, zoomLabel } = usePdfViewer()

function onDocIdChange(ID) {
  if (ID) {
    loadPdf(API.getDocumentFile(ID))
  }
}

watch(function () { return PROPS.docId }, onDocIdChange, { immediate: true })
</script>

<style scoped>
.pdf-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}

.pdf-toolbar {
  height: 42px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  padding: 0 10px;
  gap: 6px;
  flex-shrink: 0;
}

.page-info,
.zoom-label {
  font-size: 11px;
  color: var(--text2);
  min-width: 40px;
  text-align: center;
}

.sep {
  flex: 1;
}

.pdf-content {
  flex: 1;
  overflow-y: auto;
  background: #12141a;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  gap: 8px;
  position: relative;
}

.pdf-loading {
  position: absolute;
  top: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: var(--text3);
  font-size: 13px;
  z-index: 2;
}

.pdf-loading span {
  font-size: 32px;
}

.pdf-canvas {
  max-width: 100%;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.6);
  border-radius: 4px;
  display: block;
}
</style>