<template>
  <div class="relative">
    <NuxtImg
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
      :sizes="responsiveSizes"
      :loading="loading"
      :placeholder="placeholder"
      :blur="blur"
      :fit="fit"
      :position="position"
      :quality="quality"
      :format="format"
      :preload="preload"
      :class="imageClasses"
      @load="onLoad"
      @error="onError"
    />
    
    <!-- Loading skeleton -->
    <div
      v-if="isLoading"
      class="absolute inset-0 bg-gray-200 animate-pulse"
      :style="{ aspectRatio: aspectRatio }"
    />
    
    <!-- Error fallback -->
    <div
      v-if="hasError"
      class="absolute inset-0 bg-gray-100 flex items-center justify-center"
      :style="{ aspectRatio: aspectRatio }"
    >
      <div class="text-center text-gray-500 p-4">
        <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
        <p class="text-sm">{{ errorMessage }}</p>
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
  aspectRatio?: string
  loading?: 'lazy' | 'eager'
  placeholder?: boolean
  blur?: number
  fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside'
  position?: 'top' | 'right top' | 'right' | 'right bottom' | 'bottom' | 'left bottom' | 'left' | 'left top' | 'center'
  quality?: number
  format?: string
  preload?: boolean
  class?: string
  errorMessage?: string
}

const props = withDefaults(defineProps<Props>(), {
  aspectRatio: '16/9',
  loading: 'lazy',
  placeholder: true,
  blur: 50,
  fit: 'cover',
  position: 'center',
  quality: 80,
  format: 'webp',
  preload: false,
  errorMessage: 'Error al cargar la imagen'
})

const isLoading = ref(true)
const hasError = ref(false)

const responsiveSizes = computed(() => {
  // Configuración responsive para diferentes breakpoints
  return 'sm:640px md:768px lg:1024px xl:1280px'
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
