# Platzi Store 🛍️

Tienda e-commerce premium de Platzi construida con Next.js 16, Tailwind CSS v4 y Framer Motion. Estética dark mode futurista con acentos neón.

## Stack

- **Next.js 16** — App Router + API Routes + TypeScript
- **Tailwind CSS v4** — Configuración CSS-first con `@theme`
- **Framer Motion** — Animaciones y microinteracciones
- **React Context API** — Estado global del carrito y checkout
- **localStorage** — Persistencia del carrito

## Rutas principales

| Ruta | Descripción |
|---|---|
| `/` | Home con hero animado y 6 secciones |
| `/catalogo` | Catálogo con filtros por categoría, color y precio |
| `/producto/[id]` | Detalle con galería, tallas y colores |
| `/carrito` | Checkout de 4 pasos con validación estricta |
| `/confirmacion` | Confirmación de pedido con confetti |
| `/contacto` | Formulario + FAQ accordion |

## API REST

Disponible en `/api/*` con CORS abierto para integración con agentes externos.

| Endpoint | Descripción |
|---|---|
| `GET /api/products` | Todos los productos. Params: `category`, `featured`, `q`, `minPrice`, `maxPrice` |
| `GET /api/products/[id]` | Producto por ID + productos relacionados |
| `GET /api/stock/[id]` | Stock disponible y status (`disponible` / `últimas unidades` / `agotado`) |
| `GET /api/categories` | Categorías con conteo de productos |

## Productos (10)

| Producto | Precio | Stock |
|---|---|---|
| Camiseta Platzi Essentials | $89.000 | 25 |
| Hoodie Platzi Premium | $189.000 | 15 |
| Gorra Platzi Dad Hat | $59.000 | 30 |
| Sticker Pack Platzi | $15.000 | 100 |
| Mug Platzi — Code & Coffee | $35.000 | 50 |
| Termo Platzi Hydro | $125.000 | 12 |
| Mochila Platzi Tech Pack | $249.000 | 8 |
| Calcetines Platzi Pack (3) | $49.000 | 40 |
| Libreta Platzi Premium A5 | $45.000 | 35 |
| Mouse Pad Platzi Pro | $55.000 | 20 |

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Paleta de colores

| Token | Hex | Uso |
|---|---|---|
| `platzi-green` | `#98CA3F` | Primario, CTAs, acentos |
| `platzi-pink` | `#FF2D78` | Secundario, alertas |
| `platzi-dark` | `#0A0A0A` | Fondo principal |
| `platzi-darker` | `#111111` | Fondo secundario |
| `platzi-muted` | `#1A1A1A` | Cards y bordes |

## Checkout — Validación estricta

El flujo de 4 pasos bloquea avance si el paso actual es inválido:
1. **Datos personales** — nombre (3+), email, teléfono (7-10 dígitos)
2. **Dirección** — departamento, ciudad, dirección (5+)
3. **Pago** — número tarjeta (13-19), vencimiento (MM/YY), CVV (3-4)
4. **Revisión** — resumen antes de confirmar

Tarjeta de prueba: `4242 4242 4242 4242`
