<template>
  <div :class="root ? 'schema-root' : 'schema-node'">
    <div v-if="root" class="root-title">
      <span>🗂️</span> {{ node.title }}
    </div>
    <template v-if="node.children && node.children.length">
      <SchemaNodeItem v-for="(child, i) in node.children" :key="child.id || i" :node="child" :color-index="i" />
    </template>
  </div>
</template>

<script setup>
import SchemaNodeItem from './SchemaNodeItem.vue'

defineProps({
  node: { type: Object, required: true },
  root: { type: Boolean, default: false },
})
</script>

<style scoped>
.schema-root {
  font-family: var(--font-display);
}

.root-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 20px;
  padding: 14px 18px;
  margin-bottom: 14px;
  background: var(--surface2);
  border-radius: 12px;
  border: 1px solid var(--border2);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--accent);
}
</style>