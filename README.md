# MarketLens

## Descripción del proyecto

MarketLens es un catálogo de productos online. Sirve para explorar una tienda: ver todos los productos con su imagen, categoría, precio, valoración y stock, encontrar el que buscas con filtros y un buscador, y consultar la ficha completa de cada uno. Si inicias sesión, también puedes gestionar los productos, editándolos o eliminándolos.

Los datos vienen de la API pública [DummyJSON](https://dummyjson.com) y no hay backend propio: todas las llamadas van directamente a DummyJSON.

Qué puede hacer la aplicación:

- Carga el catálogo de productos en el servidor con ISR (se revalida cada 60 segundos).
- Filtra los productos por categoría y precio, y los busca por nombre.
- Permite iniciar sesión. Gestiono el estado de autenticación con un contexto (`useContext` y `useReducer`).
- Muestra el detalle de cada producto.
- Permite editar y eliminar productos, solo con la sesión iniciada.

Las operaciones PUT y DELETE de DummyJSON son simuladas: la API responde, pero no guarda ningún cambio.

Credenciales de prueba para iniciar sesión:

- Usuario: `emilys`
- Contraseña: `emilyspass`

## Cómo ejecutar en local

### Requisitos

- Node.js 20.9 o superior (se comprueba con `node -v`).
- npm.

### Instalación

1. Clona el repositorio.
2. Entra en la carpeta del proyecto.
3. Instala las dependencias con `npm install`.

### Configuración

Copia el archivo de ejemplo de variables de entorno a `.env.local`.

En PowerShell (Windows):

```powershell
Copy-Item .env.example .env.local
```

En macOS y Linux:

```bash
cp .env.example .env.local
```

### Arranque en desarrollo

Ejecuta `npm run dev`. La aplicación se abre en http://localhost:3000.

## Variables de entorno

| Variable | Descripción | Valor de ejemplo |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | URL base de la API pública DummyJSON. | `https://dummyjson.com` |

Si `NEXT_PUBLIC_API_URL` no está definida, la aplicación usa `https://dummyjson.com` por defecto.

## Vídeo de demostración

https://youtu.be/4vJE_j4fAGM

## Uso de IA

Durante la práctica usé dos herramientas de IA: ChatGPT y Claude.

ChatGPT me sirvió para estructurar los prompts que iba a enviar a Claude. Con él preparaba cada mensaje para explicarle bien el contexto y conseguir que la respuesta fuera lo más exacta posible, y así sacarle el máximo partido.

Claude fue la herramienta que usé para el proyecto en sí. Lo utilicé para encontrar errores de código que me costaba localizar, y me fue guiando hasta llegar a una solución para corregirlos. También le pedí consejos sobre cómo estructurar correctamente el código y la arquitectura de archivos del proyecto.

Fui revisando lo que me proponía para entender cada cambio y funcionamiento del proyecto.
