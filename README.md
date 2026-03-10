# DocMind Vue — Chat con PDFs

> Vue 3 · Pinia · Vue Router · Vite · Ollama llama3.2 · 100% local · 100% gratuito

---

## 🚀 Cómo ejecutarlo paso a paso

Necesitas tener **dos terminales abiertas** a la vez: una para el backend y otra para el frontend.

---

### Paso 1 — Instalar Ollama y descargar el modelo

1. Ve a [https://ollama.ai](https://ollama.ai) y descarga Ollama para tu sistema operativo
2. Instálalo y ábrelo
3. Abre una terminal y ejecuta:

```bash
ollama pull llama3.2
```

Esto descarga el modelo (puede tardar varios minutos según tu conexión). Solo hay que hacerlo una vez.

---

### Paso 2 — Arrancar el backend

Abre una terminal, navega hasta la carpeta del proyecto y entra en `backend`:

```bash
cd docmind-vue/backend
```

Instala las dependencias (solo la primera vez):

```bash
npm install
```

Arranca el servidor:

```bash
node server.js
```

Deberías ver algo como `Server running on http://localhost:3000`. **Deja esta terminal abierta.**

---

### Paso 3 — Arrancar el frontend

Abre **otra terminal** (la del backend tiene que seguir corriendo), navega hasta la carpeta del proyecto y entra en `frontend`:

```bash
cd docmind-vue/frontend
```

Instala las dependencias (solo la primera vez):

```bash
npm install
```

Arranca la app:

```bash
npm run dev
```

Deberías ver `Local: http://localhost:5173`. Abre esa dirección en tu navegador.

---

### Resumen — qué tiene que estar corriendo a la vez

| Terminal | Comando | Puerto |
|----------|---------|--------|
| Terminal 1 | `node server.js` (en `/backend`) | 3000 |
| Terminal 2 | `npm run dev` (en `/frontend`) | 5173 |

Ollama se queda corriendo en segundo plano automáticamente.

---

## 📁 Estructura del proyecto

```
docmind-vue/
├── backend/
│   ├── data/                        # Generado automáticamente — JSON con docs y chats
│   ├── uploads/                     # Generado automáticamente — PDFs subidos por el usuario
│   ├── server.js                    # Express + Ollama + pdf-parse
│   └── package.json
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.js                  # Entry: Vue + Pinia + Router + i18n
        ├── App.vue                  # Root layout
        ├── i18n/
        │   ├── index.js             # Configuración vue-i18n + detección de idioma
        │   └── locales/
        │       ├── es.js · en.js · fr.js · de.js · it.js
        │       ├── pt.js · ja.js · zh.js · ca.js · gl.js · eu.js
        ├── router/index.js          # Vue Router (/ y /chat/:id)
        ├── stores/
        │   ├── documents.js         # Pinia store — documentos
        │   └── chat.js              # Pinia store — chat
        ├── services/api.js          # Capa de API REST
        ├── composables/
        │   ├── useToast.js          # Toast notifications global
        │   ├── useConfirm.js        # Modal de confirmación global
        │   └── usePdfViewer.js      # PDF.js wrapper
        ├── views/
        │   ├── HomeView.vue         # Pantalla de bienvenida
        │   └── ChatView.vue         # Vista principal de chat
        └── components/
            ├── AppTopbar.vue        # Barra superior
            ├── AppSidebar.vue       # Librería de documentos
            ├── PdfViewer.vue        # Visor de PDF
            ├── ChatMessage.vue      # Burbuja de mensaje
            ├── ExtractPanel.vue     # Panel de extracción + descarga
            ├── SchemaTree.vue       # Árbol de esquema (root)
            ├── SchemaNodeItem.vue   # Nodo recursivo colapsable
            ├── ToastContainer.vue   # Notificaciones toast
            ├── ConfirmModal.vue     # Modal de confirmación
            ├── LangSwitcher.vue     # Selector de idioma
            └── DropOverlay.vue      # Drag & drop overlay
```

---

## ✨ Features

| Feature | Implementación |
|---|---|
| 📂 Librería de PDFs | Pinia store + Express REST |
| 📄 Visor PDF | `usePdfViewer` composable + PDF.js CDN |
| 💬 Chat con historial | Pinia chat store + Ollama `/api/chat` |
| ⚗️ Extracción de info | 5 tipos: resumen, puntos clave, entidades, tablas, custom |
| 🗂️ Esquematizar | `SchemaTree` + `SchemaNodeItem` recursivo colapsable |
| ⬇️ Descargar MD | Blob download desde backend |
| 📄 Descargar PDF | Ventana de impresión con CSS tipográfico |
| 🎯 Quick Actions | Prompts predefinidos traducidos por idioma |
| 🔔 Toasts | `useToast` composable singleton global |
| ✅ Confirm Modal | `useConfirm` composable — sin `window.confirm()` nativo |
| 🌐 i18n | 11 idiomas con detección automática del navegador |
| 🖱️ Drag & Drop | `DropOverlay` con eventos DOM nativos |
| 🔀 Routing | Vue Router con `/` y `/chat/:id` |

---

## 🌐 Idiomas soportados

🇪🇸 Español · 🇬🇧 English · 🇫🇷 Français · 🇩🇪 Deutsch · 🇮🇹 Italiano · 🇵🇹 Português · 🇯🇵 日本語 · 🇨🇳 中文 · 🏴 Català · 🏴 Galego · 🏴 Euskera

El idioma se detecta automáticamente desde `navigator.language` y se persiste en `localStorage`.

---

## 🧩 Composables

### `useToast`
Singleton global. Muestra notificaciones no bloqueantes en la esquina inferior derecha.

```js
const { toast } = useToast()
toast('Documento eliminado', 'success')   // 'success' | 'error' | 'info'
```

### `useConfirm`
Singleton global. Reemplaza `window.confirm()` con un modal propio. Devuelve una `Promise<boolean>`.

```js
const { openConfirm } = useConfirm()
const confirmed = await openConfirm('¿Eliminar documento?')
if (confirmed) { /* hacer algo */ }
```

Requiere que `<ConfirmModal />` esté registrado en `App.vue`.

### `usePdfViewer`
Wrapper sobre PDF.js (cargado desde CDN). Expone navegación por páginas y zoom.

```js
const { canvasRef, currentPage, loading, loadPdf, prevPage, nextPage, zoomIn, zoomOut, totalPages, zoomLabel } = usePdfViewer()
```

---

## 🔌 API del backend

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/documents/upload` | Sube y parsea un PDF |
| `GET` | `/api/documents` | Lista todos los documentos |
| `DELETE` | `/api/documents/:id` | Elimina documento y su historial |
| `GET` | `/api/documents/:id/file` | Sirve el PDF original |
| `POST` | `/api/documents/:id/chat` | Envía mensaje al LLM |
| `GET` | `/api/documents/:id/chat` | Obtiene historial de chat |
| `DELETE` | `/api/documents/:id/chat` | Limpia historial de chat |
| `POST` | `/api/documents/:id/extract` | Extrae información del PDF |
| `POST` | `/api/documents/:id/schematize` | Genera esquema JSON del documento |
| `GET` | `/api/documents/:id/export` | Exporta chat como Markdown |
| `POST` | `/api/documents/:id/export-extract` | Exporta extracción como Markdown |

---

## ❓ Problemas frecuentes

**La app carga pero el chat no responde**
Asegúrate de que Ollama está corriendo. Abre una terminal y ejecuta `ollama serve`. Si ya está corriendo verás un error de puerto ocupado, lo cual es bueno.

**Error `ECONNREFUSED` en el backend**
El frontend no encuentra el backend. Comprueba que la terminal con `node server.js` sigue abierta y sin errores.

**El modelo tarda mucho en responder**
Es normal la primera vez. llama3.2 se carga en RAM al recibir el primer mensaje. Las siguientes respuestas son más rápidas.

**`npm install` falla**
Asegúrate de tener Node.js 18 o superior: `node --version`.

**¿Dónde se guardan los PDFs y los chats?**
El backend crea automáticamente dos carpetas al arrancar por primera vez: `backend/uploads/` (los PDFs que subes) y `backend/data/` (los metadatos de documentos y el historial de chats en JSON). No toques esas carpetas manualmente.

---

## 📦 Dependencias principales

### Frontend
| Paquete | Uso |
|---------|-----|
| `vue` | Framework reactivo |
| `pinia` | State management |
| `vue-router` | Enrutado SPA |
| `vue-i18n` | Internacionalización |
| `lucide-vue-next` | Iconos |
| `marked` | Renderizado de Markdown |
| PDF.js | Visor PDF (CDN) |

### Backend
| Paquete | Uso |
|---------|-----|
| `express` | Servidor HTTP |
| `multer` | Subida de ficheros |
| `pdf-parse` | Extracción de texto de PDFs |
| `cors` | Cabeceras CORS |

---

## 📄 Licencia

MIT