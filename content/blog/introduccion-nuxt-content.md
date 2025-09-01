---
title: "Introducción a Nuxt Content"
description: "Aprende cómo usar Nuxt Content para crear sitios web con contenido dinámico"
date: "2024-01-15"
author: "Academy Team"
tags: ["nuxt", "content", "tutorial"]
image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop&crop=center"
navTitle: "Introducción Nuxt Content"
---

# Introducción a Nuxt Content

Nuxt Content es un módulo poderoso que te permite crear sitios web con contenido dinámico usando archivos Markdown, YAML, CSV o JSON.

## ¿Qué es Nuxt Content?

Nuxt Content es un **headless CMS** que funciona directamente con tu aplicación Nuxt. Te permite:

- Escribir contenido en Markdown
- Organizar contenido en directorios
- Buscar y filtrar contenido
- Crear APIs automáticamente
- Generar sitios estáticos

## Características Principales

### 1. Múltiples Formatos
```markdown
- Markdown (.md)
- YAML (.yml)
- CSV (.csv)
- JSON (.json)
```

### 2. Front Matter
Cada archivo puede incluir metadatos en formato YAML:

```yaml
---
title: "Mi Artículo"
description: "Descripción del artículo"
date: "2024-01-15"
tags: ["tag1", "tag2"]
---
```

### 3. Componentes Vue
Puedes usar componentes Vue directamente en tu contenido Markdown:

```vue
<MyComponent :data="example" />
```

## Ejemplo de Código

Aquí tienes un ejemplo de cómo usar Nuxt Content en tu aplicación:

```vue
<template>
  <div>
    <h1>{{ data.title }}</h1>
    <ContentRenderer :value="data" />
  </div>
</template>

<script setup>
const { data } = await queryContent('/blog/mi-articulo').findOne()
</script>
```

## Próximos Pasos

1. Configura Nuxt Content en tu proyecto
2. Crea tu primer archivo de contenido
3. Explora las APIs de consulta
4. Personaliza los componentes de renderizado

¡Empieza a crear contenido increíble con Nuxt Content!
