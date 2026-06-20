import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { useVehicleStore } from './stores/vehicle'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// Initialize vehicle store from localStorage
const vehicleStore = useVehicleStore()
vehicleStore.loadFromStorage()

app.mount('#app')
