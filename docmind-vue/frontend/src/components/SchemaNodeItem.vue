<template>
  <div class="node">
    <div class="node-header" :style="{ borderColor: color + '30' }" @click="toggle">
      <span class="node-icon">{{ safeIcon }}</span>
      <div class="node-text">
        <div class="node-title" :style="{ color }">{{ node.title }}</div>
        <div v-if="node.summary" class="node-summary">{{ node.summary }}</div>
        <div v-else-if="node.detail" class="node-summary">{{ node.detail }}</div>
      </div>
      <span v-if="hasChildren" class="toggle" :class="{ open }">▶</span>
    </div>

    <Transition name="collapse">
      <div v-if="hasChildren && open" class="node-children">
        <template v-for="(child, i) in node.children" :key="child.id || i">
          <SchemaNodeItem v-if="child.children?.length" :node="child" :color-index="i" />
          <div v-else class="leaf">
            <span class="leaf-id">{{ child.id || '·' }}</span>
            <span>{{ child.title }}<em v-if="child.detail"> — {{ child.detail }}</em></span>
          </div>
        </template>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const PROPS = defineProps({
  node: { type: Object, required: true },
  colorIndex: { type: Number, default: 0 },
})

const COLORS = ['#00e5ff', '#7c3aed', '#f59e0b', '#10b981', '#ef4444', '#3b82f6', '#ec4899']

const FALLBACK_EMOJIS = ['📋', '🎯', '💼', '🎓', '🔧', '📊', '👤', '🏢', '📅', '💡', '🌍', '✅', '⚡', '🔑', '📌']

const KEYWORD_EMOJIS = {
  info: '👤',
  personal: '👤',
  contacto: '📞',
  correo: '📧',
  formacion: '🎓',
  educacion: '🎓',
  estudios: '🎓',
  academica: '🎓',
  experiencia: '💼',
  trabajo: '💼',
  laboral: '💼',
  empresa: '🏢',
  habilidades: '🔧',
  competencias: '🔧',
  skills: '🔧',
  tecnolog: '💻',
  idiomas: '🌍',
  lengua: '🌍',
  proyecto: '⚡',
  resultado: '✅',
  objetivo: '🎯',
  resumen: '📋',
  summary: '📋',
  introduccion: '📖',
  datos: '📊',
  tabla: '📊',
  estadistica: '📊',
}

const color = computed(function () {
  return COLORS[PROPS.colorIndex % COLORS.length]
})

const hasChildren = computed(function () {
  return PROPS.node.children && PROPS.node.children.length > 0
})

const open = ref(true)

function toggle() {
  if (hasChildren.value) {
    open.value = !open.value
  }
}

const safeIcon = computed(function () {
  const ICON = PROPS.node.icon

  if (!ICON) {
    return '📌'
  }

  const IS_EMOJI = [...ICON].some(function (CHAR) { return CHAR.codePointAt(0) > 127 })

  if (IS_EMOJI) {
    return ICON
  }

  const LOWER = (PROPS.node.title || ICON).toLowerCase()

  for (const KEY of Object.keys(KEYWORD_EMOJIS)) {
    if (LOWER.includes(KEY)) {
      return KEYWORD_EMOJIS[KEY]
    }
  }

  return FALLBACK_EMOJIS[PROPS.colorIndex % FALLBACK_EMOJIS.length]
})
</script>

<style scoped>
.node {
  margin-bottom: 4px;
}

.node-header {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  cursor: pointer;
  padding: 9px 13px;
  border-radius: 10px;
  border: 1px solid transparent;
  transition: all 0.18s;
  user-select: none;
}

.node-header:hover {
  background: var(--surface2);
}

.node-icon {
  font-size: 17px;
  flex-shrink: 0;
  margin-top: 1px;
}

.node-text {
  flex: 1;
}

.node-title {
  font-weight: 700;
  font-size: 14px;
}

.node-summary {
  font-size: 11px;
  color: var(--text2);
  margin-top: 2px;
  font-family: var(--font-mono);
}

.toggle {
  font-size: 10px;
  color: var(--text3);
  transition: transform 0.2s;
  margin-top: 4px;
  flex-shrink: 0;
}

.toggle.open {
  transform: rotate(90deg);
}

.node-children {
  margin-left: 24px;
  padding-left: 12px;
  border-left: 1px dashed var(--border2);
  margin-top: 2px;
  overflow: hidden;
}

.leaf {
  padding: 6px 13px;
  border-radius: 8px;
  font-size: 12px;
  color: var(--text2);
  display: flex;
  gap: 8px;
  margin-bottom: 2px;
  font-family: var(--font-mono);
}

.leaf:hover {
  background: var(--surface2);
  color: var(--text);
}

.leaf-id {
  color: var(--text3);
  flex-shrink: 0;
  min-width: 24px;
}

.leaf em {
  color: var(--text3);
}

.collapse-enter-active,
.collapse-leave-active {
  transition: all 0.25s ease;
  max-height: 2000px;
}

.collapse-enter-from,
.collapse-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>