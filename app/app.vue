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
            <div class="flex items-center space-x-4">
              <template v-if="status === 'authenticated'">
                <span class="text-gray-700">
                  Hola, {{ data?.user?.name || data?.user?.email }}
                </span>
                <NuxtLink
                  to="/logout"
                  class="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                >
                  Cerrar Sesión
                </NuxtLink>
              </template>
              <template v-else>
                <NuxtLink
                  to="/login"
                  class="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                >
                  Iniciar Sesión
                </NuxtLink>
              </template>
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
