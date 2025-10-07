<template>
  <div class="p-8">
    <div class="mb-6">
      <h2 class="text-xl font-bold text-gray-900">
        {{ editingEndpoint ? 'Editar Endpoint' : 'Nuevo Endpoint' }}
      </h2>
      <p class="text-sm text-gray-600 mt-1">
        {{ editingEndpoint ? 'Modifica los datos del endpoint' : 'Completa el formulario para documentar un nuevo endpoint' }}
      </p>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Nombre -->
      <div>
        <label class="label">Nombre del endpoint *</label>
        <input 
          v-model="form.name"
          type="text"
          required
          class="input"
          placeholder="Ej: Obtener usuario por ID"
        />
      </div>

      <!-- Método y URL -->
      <div class="grid grid-cols-3 gap-4">
        <div>
          <label class="label">Método HTTP *</label>
          <select v-model="form.method" required class="input">
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="PATCH">PATCH</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>
        <div class="col-span-2">
          <label class="label">Ruta / URL *</label>
          <input 
            v-model="form.url"
            type="text"
            required
            class="input font-mono text-sm"
            placeholder="/users/:id"
          />
        </div>
      </div>

      <!-- Descripción -->
      <div>
        <label class="label">Descripción breve *</label>
        <textarea 
          v-model="form.description"
          required
          class="input resize-none"
          rows="3"
          placeholder="Describe qué hace este endpoint..."
        ></textarea>
      </div>

      <!-- Autenticación -->
      <div class="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
        <input 
          v-model="form.requiresAuth"
          type="checkbox"
          id="requiresAuth"
          class="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
        />
        <label for="requiresAuth" class="text-sm font-medium text-gray-700 cursor-pointer">
          Requiere autenticación
        </label>
      </div>

      <!-- Parámetros -->
      <div>
        <div class="flex items-center justify-between mb-3">
          <label class="label mb-0">Parámetros</label>
          <button 
            type="button"
            @click="addParameter"
            class="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Agregar parámetro
          </button>
        </div>
        
        <div v-if="form.parameters.length > 0" class="space-y-3">
          <div 
            v-for="(param, index) in form.parameters" 
            :key="index"
            class="bg-white border border-gray-200 rounded-lg p-4 space-y-3"
          >
            <div class="flex items-start gap-3">
              <div class="flex-1 grid grid-cols-2 gap-3">
                <input 
                  v-model="param.name"
                  type="text"
                  placeholder="Nombre"
                  class="input"
                />
                <select v-model="param.type" class="input">
                  <option value="query">Query</option>
                  <option value="path">Path</option>
                  <option value="header">Header</option>
                </select>
              </div>
              <button 
                type="button"
                @click="removeParameter(index)"
                class="text-red-600 hover:text-red-700 mt-2"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <input 
              v-model="param.description"
              type="text"
              placeholder="Descripción del parámetro"
              class="input"
            />
            <div class="flex items-center gap-2">
              <input 
                v-model="param.required"
                type="checkbox"
                :id="`param-required-${index}`"
                class="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <label :for="`param-required-${index}`" class="text-sm text-gray-700">
                Requerido
              </label>
            </div>
          </div>
        </div>
        <div v-else class="text-sm text-gray-500 text-center py-4 bg-gray-50 rounded-lg">
          No hay parámetros. Haz clic en "Agregar parámetro" para añadir uno.
        </div>
      </div>

      <!-- Body (Request) -->
      <div>
        <label class="label">Body / Request (JSON)</label>
        <textarea 
          v-model="form.body"
          class="input resize-none font-mono text-xs"
          rows="6"
          placeholder='{"example": "value"}'
        ></textarea>
        <p class="text-xs text-gray-500 mt-1">Esquema JSON del cuerpo de la petición</p>
      </div>

      <!-- Response -->
      <div>
        <label class="label">Response (JSON)</label>
        <textarea 
          v-model="form.response"
          class="input resize-none font-mono text-xs"
          rows="6"
          placeholder='{"status": "success", "data": {}}'
        ></textarea>
        <p class="text-xs text-gray-500 mt-1">Esquema JSON de la respuesta</p>
      </div>

      <!-- Botones -->
      <div class="flex gap-3 pt-4">
        <button 
          v-if="editingEndpoint"
          type="button" 
          @click="$emit('cancel')" 
          class="btn btn-secondary flex-1"
        >
          Cancelar
        </button>
        <button type="submit" class="btn btn-success flex-1">
          <svg class="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          {{ editingEndpoint ? 'Actualizar endpoint' : 'Guardar endpoint' }}
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'
import { useDocumentationStore } from '@/stores/documentationStore'

const props = defineProps({
  documentationId: {
    type: Number,
    required: true
  },
  editingEndpoint: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['saved', 'cancel'])
const store = useDocumentationStore()

const form = reactive({
  name: '',
  method: 'GET',
  url: '',
  description: '',
  requiresAuth: false,
  parameters: [],
  body: '',
  response: ''
})

function resetForm() {
  form.name = ''
  form.method = 'GET'
  form.url = ''
  form.description = ''
  form.requiresAuth = false
  form.parameters = []
  form.body = ''
  form.response = ''
}

function loadEndpoint(endpoint) {
  if (endpoint) {
    form.name = endpoint.name
    form.method = endpoint.method
    form.url = endpoint.url
    form.description = endpoint.description
    form.requiresAuth = endpoint.requiresAuth
    form.parameters = endpoint.parameters ? [...endpoint.parameters] : []
    form.body = endpoint.body || ''
    form.response = endpoint.response || ''
  }
}

watch(() => props.editingEndpoint, (newVal) => {
  if (newVal) {
    loadEndpoint(newVal)
  } else {
    resetForm()
  }
}, { immediate: true })

function addParameter() {
  form.parameters.push({
    name: '',
    type: 'query',
    required: false,
    description: ''
  })
}

function removeParameter(index) {
  form.parameters.splice(index, 1)
}

function handleSubmit() {
  const endpointData = {
    name: form.name,
    method: form.method,
    url: form.url,
    description: form.description,
    requiresAuth: form.requiresAuth,
    parameters: form.parameters.filter(p => p.name.trim() !== ''),
    body: form.body,
    response: form.response
  }

  if (props.editingEndpoint) {
    store.updateEndpoint(props.documentationId, props.editingEndpoint.id, endpointData)
  } else {
    store.addEndpoint(props.documentationId, endpointData)
  }

  resetForm()
  emit('saved')
}
</script>

