<template>
  <div class="home">
    <div class="hero">
      <div class="hero-badge">{{ $t('home.badge') }}</div>
      <h1 class="hero-title">DocMind</h1>
      <p class="hero-sub">{{ $t('app.tagline') }}</p>
      <button class="btn-upload-hero" @click="triggerUpload">{{ $t('home.uploadBtn') }}</button>
      <div class="features">
        <div class="feature" v-for="f in FEATURES" :key="f.key">
          <div class="feature-icon" :style="{ color: f.color }">
            <component :is="f.icon" :size="22" :stroke-width="1.5" />
          </div>
          <div class="feature-title">{{ $t('home.features.' + f.key + '.title') }}</div>
          <div class="feature-desc">{{ $t('home.features.' + f.key + '.desc') }}</div>
        </div>
      </div>
    </div>
    <input ref="fileInput" type="file" accept=".pdf" multiple hidden @change="onUpload" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { MessageSquare, FlaskConical, Network, FileText, Download, Lock } from 'lucide-vue-next'
import { useDocumentStore } from '@/stores/documents'
import { useToast } from '@/composables/useToast'

const { t } = useI18n()
const ROUTER = useRouter()
const DOC_STORE = useDocumentStore()
const { toast } = useToast()

const fileInput = ref(null)

const FEATURES = [
  { key: 'chat', icon: MessageSquare, color: 'var(--accent)' },
  { key: 'extract', icon: FlaskConical, color: 'var(--accent3)' },
  { key: 'schema', icon: Network, color: 'var(--accent2)' },
  { key: 'viewer', icon: FileText, color: 'var(--accent)' },
  { key: 'download', icon: Download, color: 'var(--success)' },
  { key: 'private', icon: Lock, color: 'var(--accent3)' },
]

function triggerUpload() {
  if (fileInput.value) {
    fileInput.value.click()
  }
}

async function onUpload(EVENT) {
  const FILES = Array.from(EVENT.target.files)

  for (const FILE of FILES) {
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
.home {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  overflow-y: auto;
}

.hero {
  max-width: 680px;
  text-align: center;
  width: 100%;
}

.hero-badge {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--accent2);
  background: rgba(124, 58, 237, 0.12);
  border: 1px solid rgba(124, 58, 237, 0.3);
  padding: 4px 14px;
  border-radius: 20px;
  margin-bottom: 20px;
}

.hero-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 56px;
  letter-spacing: -2px;
  line-height: 1;
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 14px;
}

.hero-sub {
  font-size: 16px;
  color: var(--text2);
  margin-bottom: 28px;
}

.btn-upload-hero {
  padding: 14px 32px;
  border-radius: 12px;
  border: none;
  background: linear-gradient(135deg, var(--accent), var(--accent2));
  color: #000;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 40px;
  display: inline-block;
}

.btn-upload-hero:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 229, 255, 0.3);
}

.features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.feature {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 18px;
  text-align: left;
  transition: border-color 0.2s;
}

.feature:hover {
  border-color: var(--border2);
}

.feature-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: var(--surface2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.feature-title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 13px;
  color: var(--text);
  margin-bottom: 4px;
}

.feature-desc {
  font-size: 11px;
  color: var(--text2);
  line-height: 1.6;
}
</style>