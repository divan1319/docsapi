<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="p-6 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h2 class="text-2xl font-bold text-gray-900">Nueva Documentación</h2>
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

      <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
        <div>
          <label class="label">Nombre del proyecto *</label>
          <input 
            v-model="form.name"
            type="text"
            required
            class="input"
            placeholder="Ej: API de Mi Aplicación"
          />
        </div>

        <div>
          <label class="label">Descripción (opcional)</label>
          <textarea 
            v-model="form.description"
            class="input resize-none"
            rows="3"
            placeholder="Describe brevemente tu API..."
          ></textarea>
        </div>

        <div>
          <label class="label">URL Base / Prefijo *</label>
          <input 
            v-model="form.baseUrl"
            type="text"
            required
            class="input font-mono text-sm"
            placeholder="https://api.miapp.com/v1 o /api/v1"
          />
          <p class="text-xs text-gray-500 mt-1">
            Esta URL se concatenará con la ruta de cada endpoint
          </p>
        </div>

        <div class="flex gap-3 pt-4">
          <button type="button" @click="$emit('close')" class="btn btn-secondary flex-1">
            Cancelar
          </button>
          <button type="submit" class="btn btn-primary flex-1">
            Crear documentación
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useDocumentationStore } from '@/stores/documentationStore'

const emit = defineEmits(['close', 'created'])
const store = useDocumentationStore()

const form = reactive({
  name: '',
  description: '',
  baseUrl: ''
})

function handleSubmit() {
  const newDoc = store.createDocumentation(form)
  emit('created', newDoc)
}
</script>

