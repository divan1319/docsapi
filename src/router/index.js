import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '@/views/Dashboard.vue'
import DocumentationEditor from '@/views/DocumentationEditor.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: Dashboard
  },
  {
    path: '/documentation/:id',
    name: 'documentation-editor',
    component: DocumentationEditor
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

