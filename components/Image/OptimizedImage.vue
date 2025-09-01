<template>
  <div class="relative overflow-hidden">
    <NuxtImg
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="loading"
      :placeholder="placeholder"
      :blur="blur"
      :fit="fit"
      :position="position"
      :background="background"
      :quality="quality"
      :format="format"
      :sizes="sizes"
      :preload="preload"
      :class="imageClasses"
      @load="onLoad"
      @error="onError"
    />
    
    <!-- Loading placeholder -->
    <div
      v-if="isLoading"
      class="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center"
    >
      <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    </div>
    
    <!-- Error state -->
    <div
      v-if="hasError"
      class="absolute inset-0 bg-gray-100 flex items-center justify-center"
    >
      <div class="text-center text-gray-500">
        <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        <p class="text-sm">Error al cargar la imagen</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  src: string
  alt: string
  width?: number | string
  height?: number | string
  loading?: 'lazy' | 'eager'
  placeholder?: boolean
  blur?: number
  fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside'
  position?: 'top' | 'right top' | 'right' | 'right bottom' | 'bottom' | 'left bottom' | 'left' | 'left top' | 'center'
  background?: string
  quality?: number
  format?: string
  sizes?: string
  preload?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  loading: 'lazy',
  placeholder: true,
  blur: 50,
  fit: 'cover',
  position: 'center',
  background: '#f3f4f6',
  quality: 80,
  format: 'webp',
  preload: false
})

const isLoading = ref(true)
const hasError = ref(false)

const imageClasses = computed(() => {
  const baseClasses = 'transition-opacity duration-300'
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
