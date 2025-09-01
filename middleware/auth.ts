export default defineNuxtRouteMiddleware((_to, _from) => {
  const { status } = useAuth()
  
  // Si el usuario no está autenticado y trata de acceder a una ruta protegida
  if (status.value === 'unauthenticated') {
    return navigateTo('/login')
  }
})
