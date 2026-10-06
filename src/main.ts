import { createApp } from 'vue'

import App from './App.vue'

import { i18n, setLocale, getInitialLocale } from './i18n'
import router from './router'

import '@styles/main.scss'

const app = createApp(App)

app.use(router)
app.use(i18n)

setLocale(getInitialLocale()).then(() => app.mount('#app'))
