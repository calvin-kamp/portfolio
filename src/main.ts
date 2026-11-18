import { createApp } from 'vue'

import App from './App.vue'

import { i18n, setLocale, getInitialLocale } from './i18n'
import router from './router'
import { vReveal } from '@/directives/reveal'

import '@styles/main.scss'

const app = createApp(App)

app.use(router)
app.use(i18n)
app.directive('reveal', vReveal)

setLocale(getInitialLocale()).then(() => app.mount('#app'))
