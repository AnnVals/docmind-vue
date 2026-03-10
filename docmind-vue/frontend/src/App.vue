<template>
  <div class="app-shell">
    <AppTopbar />
    <div class="app-body">
      <AppSidebar />
      <main class="app-main">
        <RouterView v-slot="{ Component }">
          <Transition name="fade" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </main>
    </div>
    <ToastContainer />
    <DropOverlay />
    <ConfirmModal />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useDocumentStore } from '@/stores/documents'
import AppTopbar from '@/components/AppTopbar.vue'
import AppSidebar from '@/components/AppSidebar.vue'
import ToastContainer from '@/components/ToastContainer.vue'
import DropOverlay from '@/components/DropOverlay.vue'
import ConfirmModal from '@/components/ConfirmModal.vue'

const DOC_STORE = useDocumentStore()

function onMountedHandler()
{
  DOC_STORE.fetchDocuments()
}

onMounted(onMountedHandler)
</script>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}
.app-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}
.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
}
</style>