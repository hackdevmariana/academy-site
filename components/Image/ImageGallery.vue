<template>
  <div class="space-y-4">
    <!-- Imagen principal -->
    <div class="relative">
      <NuxtImg
        :src="currentImage.src"
        :alt="currentImage.alt"
        :width="800"
        :height="600"
        :loading="'eager'"
        :placeholder="true"
        :blur="50"
        :fit="'cover'"
        :quality="85"
        :format="'webp'"
        class="w-full h-96 object-cover rounded-lg shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105"
        @click="openModal"
      />
      
      <!-- Overlay con información -->
      <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 rounded-b-lg">
        <h3 class="text-white font-semibold text-lg">{{ currentImage.title }}</h3>
        <p v-if="currentImage.description" class="text-white/80 text-sm mt-1">
          {{ currentImage.description }}
        </p>
      </div>
      
      <!-- Controles de navegación -->
      <button
        v-if="images.length > 1"
        @click="previousImage"
        class="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button
        v-if="images.length > 1"
        @click="nextImage"
        class="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
    
    <!-- Miniaturas -->
    <div v-if="images.length > 1" class="flex space-x-2 overflow-x-auto pb-2">
      <button
        v-for="(image, index) in images"
        :key="index"
        @click="selectImage(index)"
        :class="[
          'flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200',
          currentIndex === index
            ? 'border-indigo-500 ring-2 ring-indigo-200'
            : 'border-gray-200 hover:border-gray-300'
        ]"
      >
        <NuxtImg
          :src="image.src"
          :alt="image.alt"
          :width="80"
          :height="80"
          :loading="'lazy'"
          :placeholder="true"
          :blur="20"
          :fit="'cover'"
          :quality="60"
          :format="'webp'"
          class="w-full h-full object-cover"
        />
      </button>
    </div>
    
    <!-- Modal para vista ampliada -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      @click="closeModal"
    >
      <div class="relative max-w-4xl max-h-full">
        <button
          @click="closeModal"
          class="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors z-10"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <NuxtImg
          :src="currentImage.src"
          :alt="currentImage.alt"
          :width="1200"
          :height="800"
          :loading="'eager'"
          :placeholder="true"
          :blur="50"
          :fit="'contain'"
          :quality="90"
          :format="'webp'"
          class="max-w-full max-h-full object-contain rounded-lg"
          @click.stop
        />
        
        <!-- Información en el modal -->
        <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
          <h3 class="text-white font-semibold text-xl">{{ currentImage.title }}</h3>
          <p v-if="currentImage.description" class="text-white/80 mt-2">
            {{ currentImage.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface ImageItem {
  src: string
  alt: string
  title: string
  description?: string
}

interface Props {
  images: ImageItem[]
  initialIndex?: number
}

const props = withDefaults(defineProps<Props>(), {
  initialIndex: 0
})

const currentIndex = ref(props.initialIndex)
const isModalOpen = ref(false)

const currentImage = computed(() => props.images[currentIndex.value])

const selectImage = (index: number) => {
  currentIndex.value = index
}

const nextImage = () => {
  currentIndex.value = (currentIndex.value + 1) % props.images.length
}

const previousImage = () => {
  currentIndex.value = currentIndex.value === 0 ? props.images.length - 1 : currentIndex.value - 1
}

const openModal = () => {
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
}

// Navegación con teclado
const handleKeydown = (event: KeyboardEvent) => {
  if (!isModalOpen.value) return
  
  switch (event.key) {
    case 'Escape':
      closeModal()
      break
    case 'ArrowLeft':
      previousImage()
      break
    case 'ArrowRight':
      nextImage()
      break
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>
