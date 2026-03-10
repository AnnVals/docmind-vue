<template>
    <Transition name="fade">
      <div v-if="confirmVisible" class="confirm-overlay" @click.self="confirmCancel">
        <div class="confirm-box">
          <p class="confirm-message">{{ confirmMessage }}</p>
          <div class="confirm-actions">
            <button class="confirm-btn accept" @click="confirmAccept">{{ $t('confirm.accept') }}</button>
            <button class="confirm-btn cancel" @click="confirmCancel">{{ $t('confirm.cancel') }}</button>
          </div>
        </div>
      </div>
    </Transition>
  </template>
  
  <script setup>
  import { useConfirm } from '@/composables/useConfirm'
  
  const { confirmVisible, confirmMessage, confirmAccept, confirmCancel } = useConfirm()
  </script>
  
  <style scoped>
  .confirm-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 600;
    backdrop-filter: blur(3px);
  }
  
  .confirm-box {
    background: var(--surface2);
    border: 1px solid var(--border2);
    border-radius: 14px;
    padding: 28px 32px;
    min-width: 300px;
    max-width: 420px;
    box-shadow: var(--shadow);
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  
  .confirm-message {
    font-family: var(--font-display);
    font-size: 15px;
    font-weight: 600;
    color: var(--text);
    text-align: center;
    line-height: 1.5;
  }
  
  .confirm-actions {
    display: flex;
    gap: 10px;
    justify-content: center;
  }
  
  .confirm-btn {
    padding: 9px 28px;
    border-radius: 9px;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.18s;
    border: 1px solid transparent;
  }
  
  .confirm-btn.accept {
    background: var(--danger);
    color: #fff;
    border-color: var(--danger);
  }
  
  .confirm-btn.accept:hover {
    opacity: 0.85;
    transform: translateY(-1px);
  }
  
  .confirm-btn.cancel {
    background: var(--surface3);
    color: var(--text2);
    border-color: var(--border2);
  }
  
  .confirm-btn.cancel:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
  </style>