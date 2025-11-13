# CODATIE - Sitio Web Institucional

Sitio web oficial de la Conferencia de Directores de Arquitectura Técnica e Ingeniería de Edificación de España.

## 🚀 Características

- **HTML + CSS + JavaScript Vanilla**: Sin dependencias externas, fácil de desplegar y mantener
- **Diseño Responsivo**: Adaptable a móviles, tablets y escritorio
- **Paleta Elegante**: Colores serenos y profesionales alejados de azules comerciales
- **Tipografía Premium**: Google Fonts (Poppins + Lato) para un aspecto moderno
- **Imágenes de Tecnología BIM**: Fondos integrados que reflejan la actualidad de la profesión
- **Sistema de Noticias con Markdown**: Actualización sencilla mediante archivos .md
- **Datos en CSV**: Gestión simple de escuelas sin bases de datos
- **Rendimiento Óptimo**: Carga rápida sin frameworks pesados
- **Fácil Mantenimiento**: Estructura clara y código limpio

## 📁 Estructura del Proyecto

```
web/
├── index.html              # Página principal
├── css/
│   └── styles.css         # Estilos globales
├── js/
│   ├── main.js           # Funcionalidad principal
│   └── markdown-parser.js # Parser de Markdown
├── pages/
│   ├── about.html        # Sobre CODATIE
│   ├── schools.html      # Escuelas miembro
│   ├── news.html         # Lista de noticias
│   ├── article.html      # Visor de artículos
│   ├── olimpiada.html    # Información de la Olimpiada
│   └── contact.html      # Contacto
├── news/
│   ├── news-index.json   # Índice de noticias
│   └── articles/         # Artículos en Markdown
│       ├── 2024-03-15-nuevo-equipo-directivo.md
│       ├── 2024-02-10-reunion-ordinaria.md
│       └── 2024-01-20-olimpiada-2024.md
├── data/
│   └── schools.csv       # Datos de escuelas (CSV editable)
└── assets/
    └── images/           # Imágenes del sitio
        ├── hero-engineer-construction.jpg    # Hero principal
        ├── hero-city-technology.jpg          # Estadísticas
        ├── bim-tablet-modeling.jpg           # Disponible
        ├── building-facade-tech.jpg          # Disponible
        └── team-collaboration-bim.jpg        # Disponible
```

## 🖊️ Cómo Actualizar Contenido

### Añadir una Nueva Noticia

1. **Crear el archivo Markdown** en `news/articles/`:
   - Nombre: `YYYY-MM-DD-titulo-corto.md`
   - Ejemplo: `2024-11-15-nueva-reunion.md`

2. **Formato del archivo Markdown**:

```markdown
---
title: Título de la Noticia
date: 2024-11-15
school: Nombre de la Escuela (opcional)
tags: [etiqueta1, etiqueta2, etiqueta3]
---

# Título de la Noticia

Contenido del artículo en Markdown...

## Subtítulo

Más contenido...

* Lista de elementos
* Otro elemento

**Texto en negrita** y *texto en cursiva*.

[Enlace](https://ejemplo.com)
```

3. **Actualizar el índice** en `news/news-index.json`:

```json
{
  "id": "2024-11-15-nueva-reunion",
  "title": "Título de la Noticia",
  "date": "2024-11-15",
  "school": "Nombre de la Escuela",
  "excerpt": "Breve descripción de la noticia (1-2 líneas).",
  "tags": ["etiqueta1", "etiqueta2"]
}
```

### Actualizar Escuelas

Editar el archivo `data/schools.csv` con cualquier editor de texto o Excel:

```csv
name,university,location,website
Escuela de Arquitectura Técnica,Universidad Ejemplo,Madrid,https://www.ejemplo.edu
ETS Ingeniería de Edificación,Universidad Politécnica,Valencia,https://www.upv.es
```

**Importante**: Si algún campo contiene comas, envuélvelo entre comillas:
```csv
"Escuela de AT, Edificación e IE",Universidad,Ciudad,https://ejemplo.es
```

### Modificar Contenido Institucional

Las páginas estáticas (`about.html`, `olimpiada.html`, etc.) se pueden editar directamente en HTML. El contenido está claramente estructurado con comentarios.

## 🎨 Personalización de Estilos

### Paleta de Colores Elegante

Los colores están definidos en `css/styles.css` con una paleta serena y profesional:

```css
:root {
    /* Paleta Elegante */
    --color-primario: #0D2C40;       /* Azul Acero Oscuro - Títulos y fondos */
    --color-secundario: #00B4D8;     /* Azul Tech Brillante - Botones y enlaces */
    --color-acento: #D4A35D;         /* Oro/Cobre Elegante - Acentos y detalles */

    /* Fondos */
    --color-fondo: #FFFFFF;
    --color-fondo-sec: #F5F8FA;      /* Gris claro para secciones alternas */

    /* Textos */
    --color-texto: #212529;           /* Carbón Oscuro */
    --color-texto-secundario: #5A6A78; /* Gris medio */

    /* Tipografía */
    --font-titulos: 'Poppins', 'Helvetica Neue', sans-serif;
    --font-cuerpo: 'Lato', 'Arial', sans-serif;
}
```

### Imágenes de Fondo con Efecto Parallax

Las imágenes se encuentran en `assets/images/` y están totalmente integradas con efecto parallax:

**Página Principal (index.html)**:
- **Hero principal**: `hero-engineer-construction.jpg` (ingeniero con tecnología BIM)
- **Banner de Tecnología**: `bim-tablet-modeling.jpg` (tablet con modelado BIM)
- **Banner de Colaboración**: `team-collaboration-bim.jpg` (reunión profesional)
- **Sección de estadísticas**: `hero-city-technology.jpg` (ciudad inteligente)

**Páginas Secundarias**:
- **Sobre CODATIE** (`about.html`): `building-facade-tech.jpg` (fachada tecnológica)
- **Escuelas** (`schools.html`): `team-collaboration-bim.jpg` (trabajo en equipo)
- **Olimpiada** (`olimpiada.html`): `bim-tablet-modeling.jpg` (tablet BIM)

**Características visuales**:
- Efecto parallax en escritorio (background-attachment: fixed)
- Overlays de color corporativo elegante
- Desactivación automática del parallax en móviles para mejor rendimiento
- Sombras y efectos visuales profesionales

## 🌐 Despliegue

### Opción 1: Servidor Web Simple

El sitio es HTML estático y puede desplegarse en cualquier servidor web:

- **Apache/Nginx**: Copiar el contenido al directorio público
- **GitHub Pages**: Subir a un repositorio y activar Pages
- **Netlify/Vercel**: Arrastrar la carpeta a su interfaz

### Opción 2: Servidor Local para Pruebas

**Con Python:**
```bash
# Python 3
python -m http.server 8000

# Abrir en el navegador: http://localhost:8000
```

**Con Node.js:**
```bash
npx http-server -p 8000
```

**Con PHP:**
```bash
php -S localhost:8000
```

## 📝 Sintaxis Markdown Soportada

El parser incluido soporta:

- ✅ Encabezados (`#`, `##`, `###`)
- ✅ Negrita (`**texto**` o `__texto__`)
- ✅ Cursiva (`*texto*` o `_texto_`)
- ✅ Enlaces (`[texto](url)`)
- ✅ Imágenes (`![alt](url)`)
- ✅ Listas (ordenadas y desordenadas)
- ✅ Código inline (`` `código` ``)
- ✅ Bloques de código (` ```código``` `)
- ✅ Citas (`> texto`)
- ✅ Líneas horizontales (`---`)

## 🔧 Mantenimiento

### Tareas Regulares

1. **Actualizar noticias**: Añadir nuevos artículos en `news/articles/`
2. **Actualizar índice**: Mantener sincronizado `news-index.json`
3. **Revisar escuelas**: Actualizar datos en `data/schools.json`
4. **Optimizar imágenes**: Comprimir imágenes antes de subirlas

### Buenas Prácticas

- **Fechas**: Usar formato ISO (YYYY-MM-DD)
- **IDs únicos**: Para artículos, usar `fecha-titulo-corto`
- **Imágenes**: Optimizar para web (< 200KB recomendado)
- **Backup**: Hacer copias de seguridad del directorio `news/`

## 🎯 Funcionalidades Destacadas

### Sistema de Noticias

- Carga dinámica desde archivos Markdown
- Metadatos estructurados (fecha, escuela, tags)
- Generación automática de extractos
- Vista de artículo completo

### Diseño Responsivo

- Mobile-first approach
- Menú hamburguesa en dispositivos móviles
- Grid adaptativo para tarjetas
- Tipografía escalable

### SEO Optimizado

- Meta tags apropiados
- Estructura semántica HTML5
- URLs amigables
- Contenido accesible

## 📱 Compatibilidad

- ✅ Chrome/Edge (últimas 2 versiones)
- ✅ Firefox (últimas 2 versiones)
- ✅ Safari (últimas 2 versiones)
- ✅ iOS Safari
- ✅ Chrome Android

## 🆘 Soporte

Para problemas o consultas sobre el sitio web, contacte con:
- Email: info@codatie.es
- Secretaría: secretaria@codatie.es

## 📄 Licencia

© 2024 CODATIE. Todos los derechos reservados.

---

**Desarrollado con HTML5, CSS3 y JavaScript Vanilla**
