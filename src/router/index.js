import { createRouter, createWebHistory } from 'vue-router'
import GameView from '../views/GameView.vue'
import AdminView from '../views/AdminView.vue'
import ConfigView from '../views/ConfigView.vue'
import PlazaView from '../views/PlazaView.vue'

const routes = [
  { path: '/', redirect: '/game' },
  { path: '/game', name: 'game', component: GameView },
  { path: '/admin', name: 'admin', component: AdminView },
  { path: '/config', name: 'config', component: ConfigView },
  { path: '/plaza', name: 'plaza', component: PlazaView }
]

export default createRouter({
  history: createWebHistory(),
  routes
})