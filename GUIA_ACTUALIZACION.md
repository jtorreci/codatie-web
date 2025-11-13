# Guía Rápida de Actualización - CODATIE

Esta guía proporciona instrucciones paso a paso para las tareas de actualización más comunes.

## 📰 Publicar una Nueva Noticia

### Paso 1: Crear el Archivo Markdown

1. Navegar a la carpeta: `news/articles/`
2. Crear un nuevo archivo con el nombre: `YYYY-MM-DD-titulo-noticia.md`
   - Ejemplo: `2024-11-20-reunion-directores-noviembre.md`

### Paso 2: Escribir el Contenido

Copiar y rellenar esta plantilla:

```markdown
---
title: Título Completo de la Noticia
date: 2024-11-20
school: Universidad de Ejemplo (dejar vacío si es general)
tags: [reunión, coordinación, planes de estudio]
---

# Título Completo de la Noticia

Primer párrafo introductorio que resume la noticia...

## Sección Principal

Contenido detallado de la noticia...

### Subsección

Más detalles si es necesario...

## Puntos Destacados

* Punto importante 1
* Punto importante 2
* Punto importante 3

## Conclusión

Párrafo de cierre...
```

**Consejos:**
- El título debe ser claro y descriptivo
- La fecha debe estar en formato YYYY-MM-DD
- Usar 2-5 tags relevantes
- El primer párrafo debe resumir la noticia (aparecerá como extracto)

### Paso 3: Actualizar el Índice

1. Abrir el archivo: `news/news-index.json`
2. Añadir una nueva entrada al **INICIO** del array (antes del `[`):

```json
[
  {
    "id": "2024-11-20-reunion-directores-noviembre",
    "title": "Título Completo de la Noticia",
    "date": "2024-11-20",
    "school": "Universidad de Ejemplo",
    "excerpt": "Resumen breve de la noticia en 1-2 líneas.",
    "tags": ["reunión", "coordinación", "planes de estudio"]
  },
  {
    "id": "2024-03-15-nuevo-equipo-directivo",
    ...
  }
]
```

**IMPORTANTE**:
- No olvidar la coma `,` después de la llave `}`
- El `id` debe coincidir con el nombre del archivo (sin extensión .md)
- El `excerpt` es el resumen que aparece en las tarjetas de noticias

### Paso 4: Verificar

1. Abrir el sitio web en un navegador
2. Ir a la página de **Actualidad**
3. Verificar que la noticia aparece correctamente
4. Hacer clic en "Leer más" para ver el artículo completo

---

## 🏫 Añadir o Actualizar una Escuela

### Editar el archivo `data/schools.json`

Añadir una nueva entrada o modificar una existente:

```json
{
  "name": "ETS Ingeniería de Edificación",
  "university": "Universidad Completa",
  "location": "Ciudad",
  "website": "https://www.escuela.edu"
}
```

**Ordenamiento**: Las escuelas se ordenan automáticamente alfabéticamente por nombre.

---

## 🎨 Cambiar Colores del Sitio

### Editar `css/styles.css`

Al inicio del archivo encontrarás las variables CSS:

```css
:root {
    --primary-color: #1e3a8a;      /* Azul principal */
    --primary-dark: #1e40af;       /* Azul oscuro */
    --primary-light: #3b82f6;      /* Azul claro */
    --secondary-color: #f59e0b;    /* Naranja/Amarillo */
    --accent-color: #10b981;       /* Verde */
}
```

**Cambiar colores:**
1. Buscar el color deseado en una herramienta como [Coolors](https://coolors.co/)
2. Copiar el código hexadecimal (ej: `#3b82f6`)
3. Reemplazar el valor en la variable correspondiente
4. Guardar y recargar el navegador

---

## ✏️ Editar Contenido Institucional

### Página "Sobre CODATIE" (`pages/about.html`)

Buscar las secciones entre etiquetas HTML:

```html
<section>
    <h2>Título de la Sección</h2>
    <p>Contenido a editar...</p>
</section>
```

### Página "Olimpiada" (`pages/olimpiada.html`)

Similar a la anterior, buscar las secciones y editar el contenido dentro de las etiquetas `<p>`, `<h2>`, `<h3>`, etc.

### Cambiar Información de Contacto

Editar `pages/contact.html`:

```html
<div class="contact-info">
    <h3>📧 Correo Electrónico</h3>
    <p>
        General: <a href="mailto:info@codatie.es">info@codatie.es</a>
    </p>
</div>
```

**También actualizar el footer** en todas las páginas:

```html
<div class="footer-section">
    <h3>Contacto</h3>
    <p>Avda. Juan de Herrera, nº 6<br>
    Ciudad Universitaria<br>
    Madrid, España</p>
</div>
```

---

## 🖼️ Añadir Imágenes

### Paso 1: Preparar la Imagen

1. Optimizar la imagen (recomendado < 200KB)
2. Usar formatos web: JPG, PNG, WebP
3. Renombrar con nombre descriptivo: `olimpiada-2024.jpg`

### Paso 2: Subir la Imagen

Copiar la imagen a: `assets/images/`

### Paso 3: Usar en Markdown

En un artículo de noticia:

```markdown
![Descripción de la imagen](../assets/images/olimpiada-2024.jpg)
```

### Paso 4: Usar en HTML

En una página estática:

```html
<img src="../assets/images/olimpiada-2024.jpg" alt="Descripción">
```

---

## 🔧 Solución de Problemas Comunes

### La noticia no aparece

✅ **Verificar:**
- El archivo `.md` está en `news/articles/`
- El archivo está correctamente nombrado (YYYY-MM-DD-titulo.md)
- El `id` en `news-index.json` coincide con el nombre del archivo
- La sintaxis JSON es correcta (comas, llaves, corchetes)

### Error en el formato Markdown

✅ **Verificar:**
- Los metadatos están entre `---` al inicio del archivo
- La estructura de metadatos es correcta (title, date, school, tags)
- Las etiquetas están en formato array: `[tag1, tag2]`

### Caracteres extraños en el texto

✅ **Verificar:**
- El archivo está guardado con codificación UTF-8
- Usar comillas rectas (`"`) en lugar de comillas tipográficas (`"` `"`)

### Imágenes no se ven

✅ **Verificar:**
- La ruta es correcta: `../assets/images/nombre.jpg`
- El nombre del archivo coincide exactamente (mayúsculas/minúsculas)
- La imagen está en el servidor/repositorio

---

## 📅 Calendario de Mantenimiento Recomendado

### Diario
- Revisar formularios de contacto (si aplica)

### Semanal
- Publicar noticias nuevas
- Revisar enlaces rotos

### Mensual
- Actualizar información de escuelas si hay cambios
- Verificar información de eventos (Olimpiada, reuniones)

### Trimestral
- Revisar contenido institucional
- Actualizar fechas y calendarios
- Backup completo del sitio

---

## 🆘 Contacto para Soporte Técnico

Si tienes problemas que no puedes resolver:

1. Hacer una copia de seguridad del archivo problemático
2. Anotar qué cambios realizaste
3. Contactar al administrador del sitio con:
   - Descripción del problema
   - Archivos modificados
   - Capturas de pantalla si es posible

---

**Última actualización**: Noviembre 2024
