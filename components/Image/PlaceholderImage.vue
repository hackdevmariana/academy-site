<template>
  <div class="relative overflow-hidden bg-gray-200" :style="{ aspectRatio: aspectRatio }">
    <!-- Imagen placeholder generada -->
    <NuxtImg
      :src="placeholderSrc"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="loading"
      :fit="fit"
      :position="position"
      :quality="quality"
      :format="format"
      :class="imageClasses"
      @load="onLoad"
      @error="onError"
    />
    
    <!-- Overlay con texto -->
    <div class="absolute inset-0 flex items-center justify-center bg-gray-100">
      <div class="text-center text-gray-500">
        <svg class="w-12 h-12 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p class="text-sm font-medium">{{ placeholderText }}</p>
        <p v-if="dimensions" class="text-xs text-gray-400 mt-1">{{ dimensions }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  width: number | string
  height: number | string
  alt?: string
  aspectRatio?: string
  loading?: 'lazy' | 'eager'
  fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside'
  position?: 'top' | 'right top' | 'right' | 'right bottom' | 'bottom' | 'left bottom' | 'left' | 'left top' | 'center'
  quality?: number
  format?: string
  class?: string
  placeholderText?: string
  backgroundColor?: string
  textColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  alt: 'Placeholder image',
  aspectRatio: '16/9',
  loading: 'lazy',
  fit: 'cover',
  position: 'center',
  quality: 60,
  format: 'webp',
  placeholderText: 'Imagen no disponible',
  backgroundColor: '#f3f4f6',
  textColor: '#6b7280'
})

const isLoading = ref(true)
const hasError = ref(false)

const dimensions = computed(() => {
  return `${props.width} × ${props.height}`
})

const placeholderSrc = computed(() => {
  // Generar URL de placeholder usando servicios externos
  const baseUrl = 'https://via.placeholder.com'
  const size = `${props.width}x${props.height}`
  const bgColor = props.backgroundColor.replace('#', '')
  const textColor = props.textColor.replace('#', '')
  
  return `${baseUrl}/${size}/${bgColor}/${textColor}?text=${encodeURIComponent(props.placeholderText)}`
})

const imageClasses = computed(() => {
  const baseClasses = 'w-full h-full object-cover transition-opacity duration-300'
  const stateClasses = isLoading.value ? 'opacity-0' : 'opacity-100'
  return `${baseClasses} ${stateClasses} ${props.class || ''}`
})

const onLoad = () => {
  isLoading.value = false
  hasError.value = false
}

const onError = () => {
  isLoading.value = false
  hasError.value = true
}
</script>
