<template>
  <MainLayout>
    <div class="p-8">
      <!-- Header -->
      <div class="mb-8 flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Mis Documentaciones</h1>
          <p class="text-gray-600 mt-1">Gestiona la documentación de tus APIs</p>
        </div>
        <button @click="showCreateModal = true" class="btn btn-primary flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Crear nueva documentación
        </button>
      </div>

      <!-- Grid de documentaciones -->
      <div v-if="allDocumentations.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="doc in allDocumentations" 
          :key="doc.id"
          class="card hover:shadow-lg transition-shadow cursor-pointer group"
        >
          <div class="flex items-start justify-between mb-4">
            <div class="flex-1">
              <h3 class="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                {{ doc.name }}
              </h3>
              <p class="text-sm text-gray-500 mt-1">
                {{ formatDate(doc.createdAt) }}
              </p>
            </div>
            <div class="flex gap-2">
              <button 
                @click.stop="deleteDoc(doc.id)"
                class="p-2 text-gray-400 hover:text-red-600 transition-colors"
                title="Eliminar"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          <p class="text-gray-600 mb-4 line-clamp-2" v-if="doc.description">
            {{ doc.description }}
          </p>

          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm text-gray-600">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              <span class="font-mono text-xs truncate">{{ doc.baseUrl || 'Sin URL base' }}</span>
            </div>
            <div class="flex items-center gap-2 text-sm text-gray-600">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <span>{{ doc.endpoints.length }} endpoint(s)</span>
            </div>
          </div>

          <button 
            @click="openDocumentation(doc.id)"
            class="w-full btn btn-primary"
          >
            Abrir documentación
          </button>
        </div>
      </div>

      <!-- Estado vacío -->
      <div v-else class="text-center py-16">
        <svg class="w-24 h-24 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 class="text-xl font-semibold text-gray-700 mb-2">No hay documentaciones</h3>
        <p class="text-gray-500 mb-6">Crea tu primera documentación para comenzar</p>
        <button @click="showCreateModal = true" class="btn btn-primary">
          Crear nueva documentación
        </button>
      </div>
    </div>

    <!-- Modal para crear documentación -->
    <CreateDocumentationModal 
      v-if="showCreateModal"
      @close="showCreateModal = false"
      @created="handleDocumentationCreated"
    />
  </MainLayout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useDocumentationStore } from '@/stores/documentationStore'
import MainLayout from '@/components/Layout/MainLayout.vue'
import CreateDocumentationModal from '@/components/Modals/CreateDocumentationModal.vue'

const router = useRouter()
const store = useDocumentationStore()
const showCreateModal = ref(false)

const allDocumentations = store.allDocumentations

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

function openDocumentation(id) {
  router.push(`/documentation/${id}`)
}

function deleteDoc(id) {
  if (confirm('¿Estás seguro de que deseas eliminar esta documentación?')) {
    store.deleteDocumentation(id)
  }
}

function handleDocumentationCreated(doc) {
  showCreateModal.value = false
  router.push(`/documentation/${doc.id}`)
}
</script>

