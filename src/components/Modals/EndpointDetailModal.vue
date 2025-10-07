<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content max-w-4xl">
      <!-- Header -->
      <div class="p-6 border-b border-gray-200">
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="flex items-center gap-3 mb-2">
              <span 
                class="badge font-semibold text-sm"
                :class="getMethodColor(endpoint.method)"
              >
                {{ endpoint.method }}
              </span>
              <h2 class="text-2xl font-bold text-gray-900">{{ endpoint.name }}</h2>
            </div>
            <code class="text-sm text-gray-600 font-mono bg-gray-100 px-3 py-1 rounded">
              {{ baseUrl }}{{ endpoint.url }}
            </code>
          </div>
          <button 
            @click="$emit('close')"
            class="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Contenido -->
      <div class="p-6 space-y-6">
        <!-- Descripción -->
        <div>
          <h3 class="text-sm font-semibold text-gray-700 mb-2">Descripción</h3>
          <p class="text-gray-600">{{ endpoint.description }}</p>
        </div>

        <!-- Autenticación -->
        <div v-if="endpoint.requiresAuth" class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center gap-3">
          <svg class="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span class="text-yellow-800 font-medium">Este endpoint requiere autenticación</span>
        </div>

        <!-- Parámetros -->
        <div v-if="endpoint.parameters && endpoint.parameters.length > 0">
          <h3 class="text-sm font-semibold text-gray-700 mb-3">Parámetros</h3>
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-4 py-2 text-left text-xs font-semibold text-gray-700">Nombre</th>
                  <th class="px-4 py-2 text-left text-xs font-semibold text-gray-700">Tipo</th>
                  <th class="px-4 py-2 text-left text-xs font-semibold text-gray-700">Requerido</th>
                  <th class="px-4 py-2 text-left text-xs font-semibold text-gray-700">Descripción</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr v-for="(param, index) in endpoint.parameters" :key="index">
                  <td class="px-4 py-3">
                    <code class="text-sm font-mono text-primary-600">{{ param.name }}</code>
                  </td>
                  <td class="px-4 py-3">
                    <span class="badge bg-gray-100 text-gray-700">{{ param.type }}</span>
                  </td>
                  <td class="px-4 py-3">
                    <span v-if="param.required" class="text-red-600 font-medium text-sm">Sí</span>
                    <span v-else class="text-gray-400 text-sm">No</span>
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">{{ param.description || '-' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Body (Request) -->
        <div v-if="endpoint.body">
          <h3 class="text-sm font-semibold text-gray-700 mb-2">Request Body</h3>
          <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre class="text-xs text-green-400 font-mono">{{ formatJSON(endpoint.body) }}</pre>
          </div>
        </div>

        <!-- Response -->
        <div v-if="endpoint.response">
          <h3 class="text-sm font-semibold text-gray-700 mb-2">Response</h3>
          <div class="bg-gray-900 rounded-lg p-4 overflow-x-auto">
            <pre class="text-xs text-blue-400 font-mono">{{ formatJSON(endpoint.response) }}</pre>
          </div>
        </div>

        <!-- Fecha de creación -->
        <div class="text-xs text-gray-500 pt-4 border-t border-gray-200">
          Creado el {{ formatDate(endpoint.createdAt) }}
        </div>
      </div>

      <!-- Footer -->
      <div class="p-6 border-t border-gray-200 flex justify-end">
        <button @click="$emit('close')" class="btn btn-primary">
          Cerrar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  endpoint: {
    type: Object,
    required: true
  },
  baseUrl: {
    type: String,
    default: ''
  }
})

defineEmits(['close'])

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

function formatJSON(str) {
  try {
    return JSON.stringify(JSON.parse(str), null, 2)
  } catch (e) {
    return str
  }
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

