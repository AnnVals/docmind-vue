<template>
  <div class="lang-switcher" ref="containerRef">
    <button class="lang-btn" @click="toggleOpen">
      <Languages :size="14" />
      <span>{{ currentFlag }} {{ currentCode }}</span>
      <ChevronDown :size="11" :style="{ transform: chevronTransform, transition: 'transform 0.2s' }" />
    </button>
    <Transition name="fade">
      <div v-if="open" class="lang-dropdown">
        <button v-for="LOC in LOCALES" :key="LOC.code" class="lang-option"
          :class="{ active: LOC.code === currentLocale }" @click="select(LOC.code)">
          <span class="lang-flag">{{ LOC.flag }}</span>
          <span class="lang-name">{{ LOC.name }}</span>
          <Check v-if="LOC.code === currentLocale" :size="12" style="color:var(--accent);margin-left:auto" />
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Languages, ChevronDown, Check } from 'lucide-vue-next'
import { LOCALES, setLocale } from '@/i18n'

const { locale } = useI18n()

const open = ref(false)
const containerRef = ref(null)

const currentLocale = computed(function () {
  return locale.value
})

const currentEntry = computed(function () {
  return LOCALES.find(function (L) { return L.code === currentLocale.value })
})

const currentFlag = computed(function () {
  if (currentEntry.value) {
    return currentEntry.value.flag
  }
  return ''
})

const currentCode = computed(function () {
  if (currentEntry.value) {
    return currentEntry.value.code.toUpperCase()
  }
  return ''
})

const chevronTransform = computed(function () {
  if (open.value) {
    return 'rotate(180deg)'
  }
  return ''
})

function toggleOpen() {
  open.value = !open.value
}

function select(CODE) {
  setLocale(CODE)
  open.value = false
}

function onClickOutside(EVENT) {
  if (containerRef.value && !containerRef.value.contains(EVENT.target)) {
    open.value = false
  }
}

onMounted(function () {
  document.addEventListener('click', onClickOutside)
})

onUnmounted(function () {
  document.removeEventListener('click', onClickOutside)
})
</script>

<style scoped>
.lang-switcher {
  position: relative;
}

.lang-btn {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid var(--border2);
  background: var(--surface2);
  color: var(--text2);
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 11px;
  transition: all 0.2s;
}

.lang-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.lang-dropdown {
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  background: var(--surface2);
  border: 1px solid var(--border2);
  border-radius: 10px;
  overflow: hidden;
  min-width: 160px;
  box-shadow: var(--shadow);
  z-index: 200;
  max-height: 320px;
  overflow-y: auto;
}

.lang-option {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: none;
  background: transparent;
  color: var(--text2);
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 12px;
  transition: background 0.15s;
  text-align: left;
}

.lang-option:hover {
  background: var(--surface3);
  color: var(--text);
}

.lang-option.active {
  color: var(--accent);
  background: rgba(0, 229, 255, 0.05);
}

.lang-flag {
  font-size: 14px;
}

.lang-name {
  flex: 1;
}
</style>