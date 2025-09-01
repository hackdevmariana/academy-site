<template>
  <div>
    <NuxtRouteAnnouncer />
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <NuxtLink to="/" class="text-xl font-bold text-gray-900">
                Academy Site
              </NuxtLink>
            </div>
            
            <!-- Navigation Links -->
            <div class="hidden md:flex items-center space-x-8">
              <NuxtLink
                to="/blog"
                class="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Blog
              </NuxtLink>
              <NuxtLink
                to="/cursos"
                class="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Cursos
              </NuxtLink>
              <NuxtLink
                to="/recursos"
                class="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Recursos
              </NuxtLink>
              <NuxtLink
                to="/demo-imagenes"
                class="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Demo Imágenes
              </NuxtLink>
            </div>
            
            <!-- Auth Section -->
            <div class="flex items-center space-x-4">
              <template v-if="status === 'authenticated'">
                <span class="text-gray-700 text-sm">
                  Hola, {{ data?.user?.name || data?.user?.email }}
                </span>
                <NuxtLink
                  to="/logout"
                  class="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Cerrar Sesión
                </NuxtLink>
              </template>
              <template v-else>
                <NuxtLink
                  to="/login"
                  class="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Iniciar Sesión
                </NuxtLink>
              </template>
            </div>
          </div>
          
          <!-- Mobile Navigation -->
          <div class="md:hidden">
            <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-gray-200">
              <NuxtLink
                to="/blog"
                class="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
              >
                Blog
              </NuxtLink>
              <NuxtLink
                to="/cursos"
                class="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
              >
                Cursos
              </NuxtLink>
              <NuxtLink
                to="/recursos"
                class="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
              >
                Recursos
              </NuxtLink>
              <NuxtLink
                to="/demo-imagenes"
                class="text-gray-700 hover:text-indigo-600 block px-3 py-2 rounded-md text-base font-medium"
              >
                Demo Imágenes
              </NuxtLink>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main Content -->
      <main>
        <NuxtPage />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
const { status, data } = useAuth()
</script>
