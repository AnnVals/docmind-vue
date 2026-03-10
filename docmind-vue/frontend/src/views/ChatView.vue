<template>
  <div class="chat-view">
    <div class="pdf-side" :class="{ hidden: !pdfVisible }">
      <PdfViewer :doc-id="id" />
    </div>
    <div v-if="pdfVisible" class="divider" />
    <div class="chat-side">
      <div class="chat-toolbar">
        <button class="btn" :class="{ active: pdfVisible }" @click="togglePdfVisible">
          <component :is="pdfVisible ? PanelLeftClose : PanelLeftOpen" :size="14" />
          {{ pdfVisible ? $t('topbar.hidePdf') : $t('topbar.showPdf') }}
        </button>
        <span class="chat-doc-name">{{ currentDocName }}</span>
        <button class="btn" @click="extractOpen = true">
          <FlaskConical :size="14" /> {{ $t('topbar.extract') }}
        </button>
      </div>

      <div ref="messagesEl" class="messages">
        <div v-if="!chatStore.messages.length && !chatStore.loading" class="chat-welcome">
          <div class="welcome-avatar">
            <MessageSquare :size="28" stroke-width="1.5" />
          </div>
          <p>{{ $t('chat.welcome') }} <strong>{{ currentDocName }}</strong>.</p>
          <div class="quick-actions">
            <button v-for="q in $tm('chat.quick')" :key="q" class="quick-btn" @click="sendQuick(q)">{{ q }}</button>
          </div>
        </div>

        <TransitionGroup name="slide-up" tag="div" class="messages-list">
          <ChatMessage v-for="(msg, i) in chatStore.messages" :key="i" :message="msg" />
        </TransitionGroup>

        <div v-if="chatStore.loading" class="typing-row">
          <div class="msg-avatar">
            <MessageSquare :size="15" />
          </div>
          <div class="typing-bubble"><span /><span /><span /></div>
        </div>
      </div>

      <div class="input-area">
        <textarea ref="inputEl" v-model="inputText" class="chat-input" :placeholder="$t('chat.placeholder')" rows="1"
          @keydown.enter.exact.prevent="send" @input="autoResize" />
        <button class="btn-send" :disabled="!inputText.trim() || chatStore.loading" @click="send">
          <Send :size="16" />
        </button>
      </div>
    </div>

    <ExtractPanel :open="extractOpen" :doc-id="id" :doc-name="currentDocName" @close="extractOpen = false" />
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { PanelLeftClose, PanelLeftOpen, FlaskConical, Send, MessageSquare } from 'lucide-vue-next'
import { useDocumentStore } from '@/stores/documents'
import { useChatStore } from '@/stores/chat'
import { useToast } from '@/composables/useToast'
import { useConfirm } from '@/composables/useConfirm'
import PdfViewer from '@/components/PdfViewer.vue'
import ChatMessage from '@/components/ChatMessage.vue'
import ExtractPanel from '@/components/ExtractPanel.vue'

const PROPS = defineProps({ id: String })
const { t } = useI18n()
const DOC_STORE = useDocumentStore()
const chatStore = useChatStore()
const { toast } = useToast()
const { openConfirm } = useConfirm()

const pdfVisible = ref(true)
const extractOpen = ref(false)
const inputText = ref('')
const messagesEl = ref(null)
const inputEl = ref(null)

const currentDoc = computed(function () {
  return DOC_STORE.documents.find(function (D) { return D.id === PROPS.id }) || null
})

const currentDocName = computed(function () {
  if (currentDoc.value) {
    return currentDoc.value.name
  }
  return ''
})

function scrollToBottom() {
  nextTick(function () {
    if (messagesEl.value) {
      messagesEl.value.scrollTop = messagesEl.value.scrollHeight
    }
  })
}

async function onIdChange(ID) {
  if (ID) {
    chatStore.reset()
    await chatStore.loadHistory(ID)
    scrollToBottom()
  }
}

function onMessagesLengthChange() {
  nextTick(scrollToBottom)
}

watch(function () { return PROPS.id }, onIdChange, { immediate: true })
watch(function () { return chatStore.messages.length }, onMessagesLengthChange)

function togglePdfVisible() {
  pdfVisible.value = !pdfVisible.value
}

async function send() {
  const TEXT = inputText.value.trim()
  if (!TEXT || chatStore.loading) {
    return
  }
  inputText.value = ''
  await nextTick()
  if (inputEl.value) {
    inputEl.value.style.height = 'auto'
  }
  await chatStore.send(TEXT)
}

function sendQuick(TEXT) {
  inputText.value = TEXT
  send()
}

function autoResize(EVENT) {
  EVENT.target.style.height = 'auto'
  EVENT.target.style.height = Math.min(EVENT.target.scrollHeight, 120) + 'px'
}

function onTogglePdf() {
  pdfVisible.value = !pdfVisible.value
}

function onOpenExtract() {
  extractOpen.value = true
}

async function onClearChat() {
  const CONFIRMED = await openConfirm(t('chat.clearConfirm'))
  if (!CONFIRMED) {
    return
  }
  chatStore.clear()
  toast(t('chat.cleared'), 'success')
}

onMounted(function () {
  window.addEventListener('docmind:toggle-pdf', onTogglePdf)
  window.addEventListener('docmind:open-extract', onOpenExtract)
  window.addEventListener('docmind:clear-chat', onClearChat)
})

onUnmounted(function () {
  window.removeEventListener('docmind:toggle-pdf', onTogglePdf)
  window.removeEventListener('docmind:open-extract', onOpenExtract)
  window.removeEventListener('docmind:clear-chat', onClearChat)
  chatStore.reset()
})
</script>

<style scoped>
.chat-view {
  display: flex;
  height: 100%;
  overflow: hidden;
  position: relative;
}

.pdf-side {
  width: 45%;
  flex-shrink: 0;
  border-right: 1px solid var(--border);
  overflow: hidden;
  transition: width 0.3s;
}

.pdf-side.hidden {
  width: 0;
  border: none;
}

.divider {
  width: 1px;
  background: var(--border);
  flex-shrink: 0;
}

.chat-side {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-width: 0;
}

.chat-toolbar {
  height: 44px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  padding: 0 14px;
  gap: 8px;
  flex-shrink: 0;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--radius);
  border: 1px solid var(--border2);
  background: var(--surface2);
  color: var(--text2);
  font-family: var(--font-mono);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.btn.active {
  border-color: var(--accent);
  color: var(--accent);
}

.chat-doc-name {
  flex: 1;
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 13px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--text2);
}

.messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.messages-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.chat-welcome {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 40px;
  text-align: center;
  color: var(--text2);
}

.welcome-avatar {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--accent), #0ea5e9);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
}

.chat-welcome strong {
  color: var(--accent);
}

.quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: center;
  margin-top: 8px;
}

.quick-btn {
  padding: 6px 12px;
  border-radius: 20px;
  border: 1px solid var(--border2);
  background: transparent;
  color: var(--text2);
  font-family: var(--font-mono);
  font-size: 11px;
  cursor: pointer;
  transition: all 0.2s;
}

.quick-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.typing-row {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 4px 0;
  margin-top: 14px;
}

.typing-bubble {
  display: flex;
  gap: 4px;
  padding: 12px 16px;
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: 12px;
  border-top-left-radius: 4px;
}

.typing-bubble span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  animation: typing 1.2s infinite;
}

.typing-bubble span:nth-child(2) {
  animation-delay: 0.2s
}

.typing-bubble span:nth-child(3) {
  animation-delay: 0.4s
}

@keyframes typing {

  0%,
  100% {
    opacity: 0.3;
    transform: scale(0.8)
  }

  50% {
    opacity: 1;
    transform: scale(1)
  }
}

.msg-avatar {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--accent), #0ea5e9);
  color: #000;
}

.input-area {
  padding: 12px 14px;
  border-top: 1px solid var(--border);
  background: var(--surface);
  display: flex;
  gap: 8px;
  align-items: flex-end;
  flex-shrink: 0;
}

.chat-input {
  flex: 1;
  background: var(--surface2);
  border: 1px solid var(--border2);
  border-radius: 10px;
  padding: 10px 14px;
  color: var(--text);
  font-family: var(--font-mono);
  font-size: 13px;
  resize: none;
  min-height: 42px;
  max-height: 120px;
  line-height: 1.5;
  outline: none;
  transition: border-color 0.2s;
}

.chat-input:focus {
  border-color: var(--accent);
  box-shadow: var(--glow);
}

.chat-input::placeholder {
  color: var(--text3);
}

.btn-send {
  width: 42px;
  height: 42px;
  border-radius: 10px;
  flex-shrink: 0;
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
  transition: all 0.2s;
}

.btn-send:hover:not(:disabled) {
  transform: scale(1.05);
  box-shadow: 0 4px 16px rgba(0, 229, 255, 0.4);
}

.btn-send:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>