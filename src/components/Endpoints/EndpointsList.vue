<template>
  <div class="p-8">
    <div class="mb-6">
      <h2 class="text-xl font-bold text-gray-900">Endpoints Documentados</h2>
      <p class="text-sm text-gray-600 mt-1">{{ endpoints.length }} endpoint(s) registrado(s)</p>
    </div>

    <div v-if="endpoints.length > 0" class="space-y-4">
      <div 
        v-for="endpoint in endpoints" 
        :key="endpoint.id"
        class="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-all"
      >
        <!-- Header del endpoint -->
        <div class="flex items-start justify-between mb-3">
          <div class="flex items-center gap-3 flex-1">
            <span 
              class="badge font-semibold"
              :class="getMethodColor(endpoint.method)"
            >
              {{ endpoint.method }}
            </span>
            <div class="flex-1">
              <h3 class="font-semibold text-gray-900">{{ endpoint.name }}</h3>
              <code class="text-xs text-gray-600 font-mono">
                {{ baseUrl }}{{ endpoint.url }}
              </code>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span 
              v-if="endpoint.requiresAuth"
              class="text-yellow-600"
              title="Requiere autenticación"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </span>
          </div>
        </div>

        <!-- Descripción -->
        <p class="text-sm text-gray-600 mb-4">{{ endpoint.description }}</p>

        <!-- Info adicional -->
        <div class="flex items-center gap-4 mb-4 text-xs text-gray-500">
          <span v-if="endpoint.parameters && endpoint.parameters.length > 0" class="flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            {{ endpoint.parameters.length }} parámetro(s)
          </span>
          <span v-if="endpoint.body" class="flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Con body
          </span>
          <span v-if="endpoint.response" class="flex items-center gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Con response
          </span>
        </div>

        <!-- Acciones -->
        <div class="flex gap-2">
          <button 
            @click="$emit('view-detail', endpoint)"
            class="btn btn-secondary text-sm py-1.5 flex-1 flex items-center justify-center gap-2"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Ver detalle
          </button>
          <button 
            @click="$emit('edit', endpoint)"
            class="btn btn-secondary text-sm py-1.5 flex items-center justify-center gap-2"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Editar
          </button>
          <button 
            @click="$emit('delete', endpoint.id)"
            class="btn btn-danger text-sm py-1.5 flex items-center justify-center gap-2"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Eliminar
          </button>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-12">
      <svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      <h3 class="text-lg font-semibold text-gray-700 mb-2">No hay endpoints</h3>
      <p class="text-gray-500">Completa el formulario de la izquierda para agregar tu primer endpoint</p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  endpoints: {
    type: Array,
    required: true
  },
  baseUrl: {
    type: String,
    default: ''
  }
})

defineEmits(['edit', 'delete', 'view-detail'])

function getMethodColor(method) {
  const colors = {
    GET: 'bg-green-100 text-green-800',
    POST: 'bg-blue-100 text-blue-800',
    PUT: 'bg-orange-100 text-orange-800',
    PATCH: 'bg-purple-100 text-purple-800',
    DELETE: 'bg-red-100 text-red-800'
  }
  return colors[method] || 'bg-gray-100 text-gray-800'
}
</script>

