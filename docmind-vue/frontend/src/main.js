import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ROUTER from './router'
import { i18n } from './i18n'
import App from './App.vue'
import './assets/main.css'

const app = createApp(App)
app.use(createPinia())
app.use(ROUTER)
app.use(i18n)
app.mount('#app')
