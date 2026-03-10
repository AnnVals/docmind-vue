<template>
  <div class="msg" :class="message.role">
    <div class="msg-avatar">{{ avatarIcon }}</div>
    <div class="msg-body">
      <div class="msg-bubble md-content" v-html="rendered" />
      <div class="msg-time">{{ time }}</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { marked } from 'marked'

const PROPS = defineProps({
  message: { type: Object, required: true },
})

const avatarIcon = computed(function () {
  if (PROPS.message.role === 'user') {
    return '👤'
  }
  return '🤖'
})

const rendered = computed(function () {
  return marked.parse(PROPS.message.content || '')
})

const time = computed(function () {
  if (!PROPS.message.timestamp) {
    return ''
  }
  return new Date(PROPS.message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
})
</script>

<style scoped>
.msg {
  display: flex;
  gap: 10px;
  max-width: 100%;
}

.msg.user {
  flex-direction: row-reverse;
}

.msg-avatar {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  background: var(--surface3);
  align-self: flex-start;
}

.msg.user .msg-avatar {
  background: linear-gradient(135deg, var(--accent2), #9333ea);
}

.msg.assistant .msg-avatar {
  background: linear-gradient(135deg, var(--accent), #0ea5e9);
}

.msg-body {
  max-width: calc(100% - 50px);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.msg.user .msg-body {
  align-items: flex-end;
}

.msg-bubble {
  padding: 11px 15px;
  border-radius: 12px;
}

.msg.user .msg-bubble {
  background: var(--surface3);
  border: 1px solid var(--border2);
  border-top-right-radius: 4px;
}

.msg.assistant .msg-bubble {
  background: var(--surface2);
  border: 1px solid var(--border);
  border-top-left-radius: 4px;
}

.msg-time {
  font-size: 10px;
  color: var(--text3);
}
</style>