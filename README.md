# Portafolio Personal - Abel Daniel Ordoñez Vanegas

Portafolio web profesional desarrollado con **Angular 21** + **SSR** (Server-Side Rendering). Muestra información sobre mí, mis habilidades técnicas, proyectos realizados y formas de contacto.

## 🚀 Tecnologías

- **Angular 21** — Framework principal
- **Angular SSR** — Server-Side Rendering con Express
- **TypeScript** — Tipado estático
- **Vitest** — Pruebas unitarias
- **CSS3** — Estilos modernos con diseño responsivo

## ✨ Secciones

| Sección | Descripción |
|---------|-------------|
| **Hero** | Presentación principal con foto y llamado a la acción |
| **Sobre mí** | Información personal y perfil profesional |
| **Habilidades** | Tecnologías que domino (HTML, CSS, JavaScript, Angular, Java, NestJS, PostgreSQL, TypeScript) |
| **Proyectos** | Portafolio de proyectos realizados |
| **Contacto** | Enlaces a LinkedIn, GitHub, Twitter/X y formulario de contacto |

## 🛠️ Instalación

```bash
git clone <repo-url>
cd portafolio-new
npm install
```

## 📦 Desarrollo

```bash
ng serve
```

Navega a `http://localhost:4200/`. La aplicación se recarga automáticamente al modificar archivos.

## 🏗️ Build

```bash
ng build
```

Los artefactos de compilación se almacenan en `dist/`.

## 🧪 Tests

```bash
ng test
```

Ejecuta pruebas unitarias con Vitest.

## 🌐 Producción (SSR)

```bash
ng build
node dist/portafolio-new/server/server.mjs
```

El servidor Express escucha en `http://localhost:4000`.

## 📁 Estructura del proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── about/       # Sección Sobre mí
│   │   ├── contacts/    # Sección Contacto
│   │   ├── footer/      # Pie de página
│   │   ├── header/      # Navegación
│   │   ├── hero/        # Presentación principal
│   │   ├── projects/    # Proyectos realizados
│   │   └── skill/       # Habilidades técnicas
│   ├── app.ts           # Componente raíz
│   ├── app.config.ts    # Configuración de la app
│   └── app.routes.ts    # Definición de rutas
├── main.ts              # Entry point del navegador
├── main.server.ts       # Entry point del servidor
├── server.ts            # Servidor Express
└── styles.css           # Estilos globales
```
