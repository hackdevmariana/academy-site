---
title: "Configuración del Proyecto"
description: "Guía para configurar y personalizar tu proyecto Academy Site"
navTitle: "Configuración"
order: 1
---

# Configuración del Proyecto

Esta guía te ayudará a configurar y personalizar tu proyecto Academy Site.

## Estructura del Proyecto

```
academy-site/
├── app/                 # Configuración de la aplicación
├── content/            # Contenido del sitio
│   ├── blog/          # Artículos del blog
│   ├── cursos/        # Cursos disponibles
│   ├── docs/          # Documentación
│   └── recursos/      # Recursos adicionales
├── pages/             # Páginas de la aplicación
├── components/        # Componentes Vue
├── middleware/        # Middleware de Nuxt
├── server/           # API routes
└── public/           # Archivos estáticos
```

## Variables de Entorno

Crea un archivo `.env` basado en `env.example`:

```bash
# Configuración de autenticación
AUTH_SECRET=tu-secreto-super-seguro-aqui
AUTH_ORIGIN=http://localhost:3000

# Google OAuth (opcional)
GOOGLE_CLIENT_ID=tu-google-client-id
GOOGLE_CLIENT_SECRET=tu-google-client-secret

# Base de datos (si usas Prisma)
DATABASE_URL="file:./dev.db"
```

## Configuración de Contenido

### Front Matter
Cada archivo de contenido puede incluir metadatos:

```yaml
---
title: "Título del contenido"
description: "Descripción breve"
date: "2024-01-15"
author: "Autor"
tags: ["tag1", "tag2"]
image: "/images/imagen.jpg"
navTitle: "Título de navegación"
---
```

### Organización de Contenido

- **Blog**: Artículos y noticias
- **Cursos**: Material educativo
- **Docs**: Documentación técnica
- **Recursos**: Archivos y enlaces útiles

## Personalización

### Temas y Estilos
- Modifica los estilos en `assets/css/`
- Personaliza los componentes en `components/`
- Configura Tailwind CSS según tus necesidades

### Navegación
- Actualiza la navegación en `app.vue`
- Configura rutas en `pages/`
- Personaliza el middleware de autenticación

## Despliegue

### Desarrollo Local
```bash
npm run dev
```

### Producción
```bash
npm run build
npm run preview
```

### Variables de Entorno en Producción
Asegúrate de configurar todas las variables de entorno necesarias en tu plataforma de despliegue.

## Mantenimiento

- Actualiza dependencias regularmente
- Revisa logs de errores
- Haz backup del contenido regularmente
- Monitorea el rendimiento

¡Tu proyecto está listo para personalizar!
