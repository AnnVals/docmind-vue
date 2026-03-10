<template>
  <Transition name="fade">
    <div v-if="active" class="drop-overlay">
      <div class="drop-zone">
        <span class="drop-icon">📂</span>
        <span>Suelta tu PDF aquí</span>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useDocumentStore } from '@/stores/documents'
import { useToast } from '@/composables/useToast'
import { useRouter } from 'vue-router'

const ACTIVE = ref(false)
const DOC_STORE = useDocumentStore()
const { toast } = useToast()
const ROUTER = useRouter()

const active = ACTIVE

function onDragOver(EVENT) {
  EVENT.preventDefault()
  ACTIVE.value = true
}

function onDragLeave(EVENT) {
  if (!EVENT.relatedTarget) {
    ACTIVE.value = false
  }
}

async function onDrop(EVENT) {
  EVENT.preventDefault()
  ACTIVE.value = false

  const FILES = Array.from(EVENT.dataTransfer.files).filter(function (F) {
    return F.name.endsWith('.pdf')
  })

  if (!FILES.length) {
    toast('Solo se aceptan PDFs', 'error')
    return
  }

  for (const FILE of FILES) {
    toast('Subiendo ' + FILE.name + '...')
    try {
      const DOC = await DOC_STORE.uploadDocument(FILE)
      toast(FILE.name + ' subido!', 'success')
      ROUTER.push({ name: 'chat', params: { id: DOC.id } })
    }
    catch (ERROR) {
      toast(ERROR.message, 'error')
    }
  }
}

onMounted(function () {
  document.addEventListener('dragover', onDragOver)
  document.addEventListener('dragleave', onDragLeave)
  document.addEventListener('drop', onDrop)
})

onUnmounted(function () {
  document.removeEventListener('dragover', onDragOver)
  document.removeEventListener('dragleave', onDragLeave)
  document.removeEventListener('drop', onDrop)
})
</script>

<style scoped>
.drop-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.82);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 400;
  backdrop-filter: blur(4px);
}

.drop-zone {
  border: 2px dashed var(--accent);
  border-radius: 20px;
  padding: 60px 80px;
  text-align: center;
  color: var(--accent);
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  box-shadow: var(--glow);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.drop-icon {
  font-size: 52px;
}
</style>