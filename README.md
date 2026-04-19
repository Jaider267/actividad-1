# RPG Navigation System

Un sistema de navegación para un juego de rol (RPG) construido con React, React Router, Zustand y Tailwind CSS.

## Características

- **Estado Global**: Gestión del nombre del jugador y ubicación actual usando Zustand.
- **Navegación Fluida**: Uso de React Router para rutas protegidas.
- **Tema Oscuro/Claro**: Persistente en localStorage con Context API.
- **Interfaz Responsiva**: Diseñada con Tailwind CSS.

## Instalación

1. Clona el repositorio.
2. Instala las dependencias: `npm install`
3. Inicia el servidor de desarrollo: `npm run dev`

## Uso

1. En la página de inicio, ingresa tu nombre y haz clic en "Comenzar Aventura".
2. Navega por el mundo usando los botones de dirección en la página de exploración.
3. Ve el mapa completo en la página de mapa, donde se resalta tu ubicación actual.
4. Cambia entre temas claro y oscuro usando el botón en la barra de navegación.

## Tecnologías

- React 19
- React Router DOM 7
- Zustand
- Tailwind CSS 4
- Vite
- TypeScript
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
