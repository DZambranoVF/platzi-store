# CLAUDE.md — Platzi Store

**Estado:** ✅ COMPLETO Y FUNCIONAL  
**Última actualización:** 2026-04-16

## RUTAS PRINCIPALES

| Ruta | Descripción |
|---|---|
| `/` | Home (hero + 6 secciones) |
| `/catalogo` | Catálogo con filtros (categoría, color, precio) |
| `/producto/[id]` | Detalle de producto con galería |
| `/carrito` | Checkout 4-step (personal → dirección → pago → revisión) |
| `/confirmacion` | Confirmación con confetti |
| `/contacto` | Formulario contacto + FAQ (6 preguntas) |

## API REST (`app/api/`)

Todas las rutas responden JSON con CORS abierto (`Access-Control-Allow-Origin: *`).

| Endpoint | Método | Descripción |
|---|---|---|
| `/api/products` | GET | Todos los productos. Params: `category`, `featured`, `q`, `minPrice`, `maxPrice` |
| `/api/products/[id]` | GET | Producto por ID + relacionados |
| `/api/stock/[id]` | GET | `{ stock, inStock, status }` donde status es `disponible` / `últimas unidades` / `agotado` |
| `/api/categories` | GET | Categorías con conteo de productos |

## STACK TECNICO

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 (configuración CSS-first con `@theme` en globals.css, NO tailwind.config.ts)
- Framer Motion
- React Context API (CartContext, CheckoutContext)
- localStorage para persistencia del carrito

## COMPONENTES PRINCIPALES

### Layout
- `Navbar.tsx`: Fixed top, blur on scroll, carrito badge
- `Footer.tsx`: 4 columnas, social media

### Home (6 secciones)
- `HeroSection.tsx`: Fullscreen con glows animados
- `FeaturedProducts.tsx`: Grid 3 cols
- `ManifestoStrip.tsx`: "Aprende. Construye. Úsalo."
- `QuickCategories.tsx`: 3 cards de categorías
- `SocialProof.tsx`: 3 stats animadas
- `Newsletter.tsx`: Email subscription

### Catalog
- `ProductGrid.tsx`: Grid responsive con skeleton loading
- `ProductCard.tsx`: Card con hover overlay
- `FilterSidebar.tsx`: Filtros (categoría, color, precio)

### Product Detail
- `ProductGallery.tsx`: Galería con thumbnails
- `ProductInfo.tsx`: Info, talla, cantidad, CTAs
- `ProductTabs.tsx`: Descripción, Materiales, Cuidados
- `RelatedProducts.tsx`: 4 productos relacionados

### Checkout (STRICT BLOCKING)
- `CheckoutProgress.tsx`: Indicador pasos 1-2-3-4
- `Step1Personal.tsx`: Nombre, Email, Teléfono
- `Step2Address.tsx`: Departamento, Ciudad, Dirección
- `Step3Payment.tsx`: Tarjeta + preview mockup
- `Step4Review.tsx`: Resumen final

### Cart
- `CartDrawer.tsx`: Modal from right
- `CartItem.tsx`: Item individual
- `CartSummary.tsx`: Subtotal, Envío, Total

## TIPOS DE DATOS (`types/index.ts`)

```ts
Product: id, name, category, price, description, images, variants, sizes, inStock, stock, featured
CartItem: productId, quantity, selectedColor, selectedSize, price
PersonalData: name, email, phone
AddressData: department, city, address, complement, references, postalCode
PaymentData: cardholderName, cardNumber, expiryDate, cvv
CheckoutStep: 1 | 2 | 3 | 4
```

## CONTEXTOS

**CartContext:**
- State: `items[]`, `total`, `itemCount`
- Methods: `addItem`, `removeItem`, `updateQuantity`, `clearCart`, `getCartTotal`, `getShippingCost`, `getTotalWithShipping`
- Persistencia: localStorage `"platzistore_cart"`
- Envío: Gratis si >= $150.000, sino $15.000

**CheckoutContext:**
- State: `currentStep`, `formData` (step1, step2, step3)
- Methods: `updateStep1`, `updateStep2`, `updateStep3`, `canAdvance`, `reset`
- VALIDATION STRICT: `canAdvance` retorna false si paso inválido

## VALIDACIONES (`lib/validations.ts`)

| Paso | Campos | Reglas |
|---|---|---|
| Step 1 | name, email, phone | nombre (3+), email (regex), teléfono (7-10 dígitos) |
| Step 2 | department, city, address | departamento, ciudad, dirección (5+) |
| Step 3 | cardNumber, expiryDate, cvv | tarjeta (13-19), MM/YY, CVV (3-4) |

## PALETA DE COLORES (definida en `globals.css` con `@theme`)

```css
--color-platzi-green: #98CA3F;   /* Primary */
--color-platzi-pink:  #FF2D78;   /* Secondary */
--color-platzi-dark:  #0A0A0A;   /* Background */
--color-platzi-darker: #111111;
--color-platzi-muted: #1A1A1A;   /* Cards */
```

## PRODUCTOS Y STOCK (10 productos en `data/products.ts`)

| ID | Nombre | Precio | Stock |
|---|---|---|---|
| `camisa-platzi-1` | Camiseta Platzi Essentials | $89.000 | 25 |
| `hoodie-platzi-1` | Hoodie Platzi Premium | $189.000 | 15 |
| `gorra-platzi-1` | Gorra Platzi Dad Hat | $59.000 | 30 |
| `sticker-pack-platzi-1` | Sticker Pack Platzi | $15.000 | 100 |
| `mug-platzi-1` | Mug Platzi — Code & Coffee | $35.000 | 50 |
| `termo-platzi-1` | Termo Platzi Hydro | $125.000 | 12 |
| `mochila-platzi-1` | Mochila Platzi Tech Pack | $249.000 | 8 |
| `calcetines-platzi-1` | Calcetines Platzi Pack (3) | $49.000 | 40 |
| `libreta-platzi-1` | Libreta Platzi Premium A5 | $45.000 | 35 |
| `mousepad-platzi-1` | Mouse Pad Platzi Pro | $55.000 | 20 |

## UTILIDADES (`lib/utils.ts`)

- `cn()` → Combina clsx + tailwind-merge
- `formatCOP()` → 89000 → "$89.000"
- `getCartItemKey()` → "1-Negro-M"
- `generateOrderId()` → "PLZ-XXXX-XXXX"
- `calculateShipping()` → 0 o 15000

## NOTAS IMPORTANTES

- **Tailwind v4**: La configuración de colores/fuentes/sombras va en `@theme {}` dentro de `globals.css`. El `tailwind.config.ts` solo tiene `content`. NO agregar `@import url()` de Google Fonts en CSS — las fuentes se manejan con `next/font/google` en `layout.tsx`.
- **Checkout**: Validación estricta, no se puede avanzar sin completar el paso actual
- **Carrito**: Persiste en localStorage, se restaura al recargar
- **CORS**: Todas las rutas `/api/*` tienen `Access-Control-Allow-Origin: *` para integración con agentes externos
- **Tarjeta de prueba**: `4242 4242 4242 4242`
