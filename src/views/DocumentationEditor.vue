<template>
  <MainLayout>
    <div v-if="documentation" class="h-screen flex flex-col">
      <!-- Header -->
      <div class="bg-white border-b border-gray-200 px-8 py-6">
        <div class="flex items-center justify-between">
          <div>
            <div class="flex items-center gap-3 mb-2">
              <router-link to="/" class="text-gray-400 hover:text-gray-600">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </router-link>
              <h1 class="text-2xl font-bold text-gray-900">{{ documentation.name }}</h1>
            </div>
            <p class="text-sm text-gray-600 flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              <span class="font-mono">{{ documentation.baseUrl }}</span>
            </p>
          </div>
          <div class="text-right">
            <div class="text-sm text-gray-600">Total de endpoints</div>
            <div class="text-3xl font-bold text-primary-600">{{ documentation.endpoints.length }}</div>
          </div>
        </div>
      </div>

      <!-- Split panel -->
      <div class="flex-1 flex overflow-hidden">
        <!-- Panel izquierdo: Formulario -->
        <div class="w-1/2 border-r border-gray-200 overflow-y-auto">
          <EndpointForm 
            :documentation-id="documentation.id"
            :editing-endpoint="editingEndpoint"
            @saved="handleEndpointSaved"
            @cancel="handleCancelEdit"
          />
        </div>

        <!-- Panel derecho: Lista de endpoints -->
        <div class="w-1/2 overflow-y-auto bg-gray-50">
          <EndpointsList 
            :endpoints="documentation.endpoints"
            :base-url="documentation.baseUrl"
            @edit="handleEditEndpoint"
            @delete="handleDeleteEndpoint"
            @view-detail="handleViewDetail"
          />
        </div>
      </div>
    </div>

    <div v-else class="h-screen flex items-center justify-center">
      <div class="text-center">
        <svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 class="text-xl font-semibold text-gray-700">Documentación no encontrada</h3>
        <router-link to="/" class="btn btn-primary mt-4">
          Volver al dashboard
        </router-link>
      </div>
    </div>

    <!-- Modal de detalle -->
    <EndpointDetailModal 
      v-if="selectedEndpoint"
      :endpoint="selectedEndpoint"
      :base-url="documentation?.baseUrl"
      @close="selectedEndpoint = null"
    />
  </MainLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useDocumentationStore } from '@/stores/documentationStore'
import MainLayout from '@/components/Layout/MainLayout.vue'
import EndpointForm from '@/components/Endpoints/EndpointForm.vue'
import EndpointsList from '@/components/Endpoints/EndpointsList.vue'
import EndpointDetailModal from '@/components/Modals/EndpointDetailModal.vue'

const route = useRoute()
const store = useDocumentationStore()

const editingEndpoint = ref(null)
const selectedEndpoint = ref(null)

const documentation = computed(() => {
  return store.getDocumentationById(route.params.id)
})

function handleEndpointSaved() {
  editingEndpoint.value = null
}

function handleCancelEdit() {
  editingEndpoint.value = null
}

function handleEditEndpoint(endpoint) {
  editingEndpoint.value = endpoint
  // Scroll al formulario
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function handleDeleteEndpoint(endpointId) {
  if (confirm('¿Estás seguro de que deseas eliminar este endpoint?')) {
    store.deleteEndpoint(route.params.id, endpointId)
  }
}

function handleViewDetail(endpoint) {
  selectedEndpoint.value = endpoint
}
</script>

