---
title: "Configuración de Autenticación con Nuxt Auth"
description: "Guía completa para implementar autenticación en aplicaciones Nuxt"
date: "2024-01-20"
author: "Academy Team"
tags: ["nuxt", "auth", "security", "tutorial"]
image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop&crop=center"
navTitle: "Autenticación Nuxt"
---

# Configuración de Autenticación con Nuxt Auth

La autenticación es un aspecto fundamental en las aplicaciones web modernas. Con Nuxt Auth, puedes implementar sistemas de autenticación robustos y seguros.

## ¿Por qué usar Nuxt Auth?

Nuxt Auth proporciona:

- **Seguridad**: Implementación de mejores prácticas de seguridad
- **Flexibilidad**: Múltiples proveedores de autenticación
- **Simplicidad**: API fácil de usar
- **Integración**: Funciona perfectamente con Nuxt

## Proveedores Soportados

### 1. Credenciales
Autenticación tradicional con email y contraseña:

```typescript
CredentialsProvider({
  name: 'credentials',
  credentials: {
    email: { label: 'Email', type: 'email' },
    password: { label: 'Password', type: 'password' }
  },
  async authorize(credentials) {
    // Lógica de validación
  }
})
```

### 2. OAuth Providers
- Google
- GitHub
- Discord
- Y muchos más...

## Configuración Básica

### 1. Instalación
```bash
npm install @sidebase/nuxt-auth
```

### 2. Configuración en nuxt.config.ts
```typescript
export default defineNuxtConfig({
  modules: ['@sidebase/nuxt-auth'],
  auth: {
    provider: {
      type: 'authjs'
    }
  }
})
```

### 3. API Route
```typescript
// server/api/auth/[...].ts
export default NuxtAuthHandler({
  providers: [
    // Configuración de proveedores
  ]
})
```

## Protección de Rutas

Usa middleware para proteger rutas:

```typescript
// middleware/auth.ts
export default defineNuxtRouteMiddleware((to, from) => {
  const { status } = useAuth()
  
  if (status.value === 'unauthenticated') {
    return navigateTo('/login')
  }
})
```

## Mejores Prácticas

1. **Usa HTTPS** en producción
2. **Configura variables de entorno** para secretos
3. **Implementa rate limiting**
4. **Valida datos de entrada**
5. **Usa tokens JWT** para sesiones

## Ejemplo Completo

```vue
<template>
  <div>
    <div v-if="status === 'authenticated'">
      <h1>Bienvenido, {{ data?.user?.name }}</h1>
      <button @click="signOut">Cerrar Sesión</button>
    </div>
    <div v-else>
      <button @click="signIn">Iniciar Sesión</button>
    </div>
  </div>
</template>

<script setup>
const { status, data, signIn, signOut } = useAuth()
</script>
```

## Conclusión

Nuxt Auth simplifica la implementación de autenticación en aplicaciones Nuxt, proporcionando una base sólida y segura para tus proyectos.
