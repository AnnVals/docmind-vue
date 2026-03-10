<template>
  <header class="topbar">
    <RouterLink to="/" class="logo">DocMind<span>AI</span></RouterLink>
    <Transition name="fade">
      <div v-if="currentDoc" class="doc-badge">
        <span class="dot" />
        <span>{{ currentDoc.name }}</span>
      </div>
    </Transition>
    <div class="sep" />
    <template v-if="currentDoc">
      <button class="topbar-btn" @click="dispatchEvent('toggle-pdf')">
        <FileText :size="16" />
        <span class="topbar-btn-label">{{ $t('topbar.pdf') }}</span>
      </button>
      <button class="topbar-btn" @click="dispatchEvent('open-extract')">
        <FlaskConical :size="16" />
        <span class="topbar-btn-label">{{ $t('topbar.extract') }}</span>
      </button>
      <button class="topbar-btn" @click="exportChat">
        <Download :size="16" />
        <span class="topbar-btn-label">{{ $t('topbar.export') }}</span>
      </button>
      <button class="topbar-btn danger" @click="dispatchEvent('clear-chat')">
        <Trash2 :size="16" />
        <span class="topbar-btn-label">{{ $t('topbar.clear') }}</span>
      </button>
    </template>
    <LangSwitcher />
    <div class="model-badge"><span class="model-dot" />llama3.2</div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { FileText, FlaskConical, Download, Trash2 } from 'lucide-vue-next'
import { useDocumentStore } from '@/stores/documents'
import { API } from '@/services/api'
import LangSwitcher from '@/components/LangSwitcher.vue'

const ROUTE = useRoute()
const DOC_STORE = useDocumentStore()

const currentDoc = computed(function () {
  if (!ROUTE.params.id) {
    return null
  }
  return DOC_STORE.documents.find(function (D) { return D.id === ROUTE.params.id }) || null
})

function dispatchEvent(EVENT_NAME) {
  window.dispatchEvent(new Event('docmind:' + EVENT_NAME))
}

function exportChat() {
  if (ROUTE.params.id) {
    window.open(API.exportChat(ROUTE.params.id), '_blank')
  }
}
</script>

<style scoped>
.topbar {
  height: 56px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  padding: 0 20px;
  gap: 6px;
  flex-shrink: 0;
  z-index: 100;
}

.logo {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 20px;
  letter-spacing: -0.5px;
  text-decoration: none;
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  flex-shrink: 0;
  transition: opacity 0.2s;
}

.logo:hover {
  opacity: 0.8;
}

.logo span {
  -webkit-text-fill-color: var(--text3);
  font-weight: 400;
  font-size: 11px;
  margin-left: 6px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.doc-badge {
  display: flex;
  align-items: center;
  gap: 7px;
  background: var(--surface2);
  border: 1px solid var(--border2);
  padding: 5px 11px;
  border-radius: 8px;
  font-size: 12px;
  color: var(--text2);
  max-width: 220px;
  overflow: hidden;
  margin-left: 8px;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success);
  flex-shrink: 0;
  animation: pulse 2s infinite;
}

.doc-badge span:last-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sep {
  flex: 1;
}

.topbar-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid var(--border2);
  background: var(--surface2);
  color: var(--text2);
  cursor: pointer;
  transition: all 0.2s;
  min-width: 54px;
}

.topbar-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
  box-shadow: var(--glow);
}

.topbar-btn.danger:hover {
  border-color: var(--danger);
  color: var(--danger);
}

.topbar-btn-label {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 9px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.model-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--text3);
  letter-spacing: 1px;
  padding: 5px 10px;
  border-radius: 6px;
  border: 1px solid var(--border);
  margin-left: 2px;
}

.model-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent2);
}

@keyframes pulse {

  0%,
  100% {
    opacity: 1
  }

  50% {
    opacity: 0.4
  }
}
</style>