import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useDocumentationStore = defineStore('documentation', () => {
  // State
  const documentations = ref([])
  const nextId = ref(1)

  // Getters
  const allDocumentations = computed(() => documentations.value)
  
  const getDocumentationById = computed(() => {
    return (id) => documentations.value.find(doc => doc.id === parseInt(id))
  })

  // Actions
  function createDocumentation(data) {
    const newDoc = {
      id: nextId.value++,
      name: data.name,
      description: data.description || '',
      baseUrl: data.baseUrl || '',
      createdAt: new Date().toISOString(),
      endpoints: []
    }
    documentations.value.push(newDoc)
    return newDoc
  }

  function updateDocumentation(id, data) {
    const index = documentations.value.findIndex(doc => doc.id === parseInt(id))
    if (index !== -1) {
      documentations.value[index] = {
        ...documentations.value[index],
        ...data,
        id: documentations.value[index].id,
        createdAt: documentations.value[index].createdAt
      }
    }
  }

  function deleteDocumentation(id) {
    const index = documentations.value.findIndex(doc => doc.id === parseInt(id))
    if (index !== -1) {
      documentations.value.splice(index, 1)
    }
  }

  function addEndpoint(docId, endpoint) {
    const doc = documentations.value.find(d => d.id === parseInt(docId))
    if (doc) {
      const newEndpoint = {
        id: Date.now(),
        ...endpoint,
        createdAt: new Date().toISOString()
      }
      doc.endpoints.push(newEndpoint)
      return newEndpoint
    }
  }

  function updateEndpoint(docId, endpointId, data) {
    const doc = documentations.value.find(d => d.id === parseInt(docId))
    if (doc) {
      const index = doc.endpoints.findIndex(e => e.id === endpointId)
      if (index !== -1) {
        doc.endpoints[index] = {
          ...doc.endpoints[index],
          ...data,
          id: doc.endpoints[index].id,
          createdAt: doc.endpoints[index].createdAt
        }
      }
    }
  }

  function deleteEndpoint(docId, endpointId) {
    const doc = documentations.value.find(d => d.id === parseInt(docId))
    if (doc) {
      const index = doc.endpoints.findIndex(e => e.id === endpointId)
      if (index !== -1) {
        doc.endpoints.splice(index, 1)
      }
    }
  }

  return {
    documentations,
    allDocumentations,
    getDocumentationById,
    createDocumentation,
    updateDocumentation,
    deleteDocumentation,
    addEndpoint,
    updateEndpoint,
    deleteEndpoint
  }
})

