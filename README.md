# Catálogo de canciones

Aplicación web en TypeScript con Vite que muestra un carrusel de canciones destacadas y permite buscar canciones con paginación.

## Estructura del proyecto

```
.
├── index.html              # Página principal
├── package.json            # Dependencias y scripts
├── tsconfig.json           # Configuración de TypeScript
└── src/
    ├── main.ts             # Punto de entrada: lógica de la página
    ├── api.ts              # Consumo de la API y paginación
    ├── types.ts            # Tipos (Song, SongPage)
    ├── styles.css          # Estilos
    └── components/
        ├── card.ts         # Tarjeta de canción
        └── pagination.ts   # Controles de paginación
```

## Cómo ejecutarlo

Requisitos: [Node.js](https://nodejs.org/) 18 o superior.

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (http://localhost:5173)
```

Otros comandos:

```bash
npm run build    # compila TypeScript y genera /dist
npm run preview  # sirve la versión compilada
```

## API utilizada

[iTunes Search API](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/) (`https://itunes.apple.com/search`). No requiere clave ni registro.

- Se consulta con `media=music` y `entity=song`.
- El carrusel inicial usa la búsqueda por defecto `top hits`.
- La API no admite `offset`, así que la paginación (12 canciones por página) se hace en el cliente.
