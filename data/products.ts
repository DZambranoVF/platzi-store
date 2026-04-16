import { Product } from '@/types';

export const PRODUCTS: Product[] = [
  {
    id: 'camisa-platzi-1',
    name: 'Camiseta Platzi Essentials',
    category: 'ropa',
    price: 89000,
    shortDescription: 'Tu hoodie favorito acaba de llegar',
    fullDescription:
      'Camiseta premium de algodón 100% orgánico con el logo de Platzi. Diseñada para quienes viven el código en la piel. Calidad que dura más que cualquier bootcamp.',
    materials: 'Algodón orgánico 100%, grosor 180 GSM, tejido jersey suave',
    careInstructions: 'Lavar en agua fría. No usar lejía. Secar en plano.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop',
    ],
    variants: [
      {
        color: 'negro',
        hex: '#0A0A0A',
        image:
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop',
        availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      },
      {
        color: 'blanco',
        hex: '#FFFFFF',
        image:
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop',
        availableSizes: ['S', 'M', 'L', 'XL'],
      },
      {
        color: 'verde',
        hex: '#98CA3F',
        image:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop',
        availableSizes: ['M', 'L', 'XL', 'XXL'],
      },
    ],
    inStock: true,
    stock: 25,
    featured: true,
  },
  {
    id: 'hoodie-platzi-1',
    name: 'Hoodie Platzi Premium',
    category: 'ropa',
    price: 189000,
    shortDescription: 'Abrigo de código. Úsalo en el trabajo, en el stream, en la vida',
    fullDescription:
      'Hoodie de fleece premium con bolsillos cálidos y cierre frontal fluido. El uniforme de la comunidad tech que realmente funciona.',
    materials: 'Fleece 100% poliéster, peso 280 GSM, forro interior suave',
    careInstructions: 'Lavar en agua templada. Secar en secadora a temperatura baja.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1556821552-5ff63b1ce257?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1578932750294-708c7a562d91?w=600&h=600&fit=crop',
    ],
    variants: [
      {
        color: 'negro',
        hex: '#0A0A0A',
        image:
          'https://images.unsplash.com/photo-1556821552-5ff63b1ce257?w=600&h=600&fit=crop',
        availableSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      },
      {
        color: 'gris',
        hex: '#808080',
        image:
          'https://images.unsplash.com/photo-1578932750294-708c7a562d91?w=600&h=600&fit=crop',
        availableSizes: ['S', 'M', 'L', 'XL'],
      },
    ],
    inStock: true,
    stock: 15,
    featured: true,
  },
  {
    id: 'gorra-platzi-1',
    name: 'Gorra Platzi Dad Hat',
    category: 'accesorios',
    price: 59000,
    shortDescription: 'Estilo premium con ajuste perfecto',
    fullDescription:
      'Gorra de dad hat con aro ajustable. Tela de alta calidad con bordado de precisión. Complementa cualquier outfit de desarrollador.',
    materials: 'Algodón twill 100%, cierre ajustable de metal',
    careInstructions: 'Lavar a mano con agua fría. No centrifugar.',
    images: [
      'https://images.unsplash.com/photo-1585399751879-15ba0471f237?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1515074519874-b4a3c51e9edc?w=600&h=600&fit=crop',
    ],
    variants: [
      {
        color: 'negro',
        hex: '#0A0A0A',
        image:
          'https://images.unsplash.com/photo-1585399751879-15ba0471f237?w=600&h=600&fit=crop',
      },
      {
        color: 'blanco',
        hex: '#FFFFFF',
        image:
          'https://images.unsplash.com/photo-1515074519874-b4a3c51e9edc?w=600&h=600&fit=crop',
      },
    ],
    inStock: true,
    stock: 30,
    featured: true,
  },
  {
    id: 'sticker-pack-platzi-1',
    name: 'Sticker Pack Platzi',
    category: 'stickers',
    price: 15000,
    shortDescription: 'Decoración geek para tu laptop',
    fullDescription:
      'Pack de 8 stickers vibrantes con logos de Platzi y referencias a desarrollo web. Material premium con acabado mate.',
    materials: 'Vinilo de grado industrial, acabado mate resistente a agua',
    careInstructions: 'Aplicar en superficies limpias. Duración de 3-5 años.',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop',
    ],
    variants: [
      {
        color: 'blanco',
        hex: '#FFFFFF',
        image:
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop',
      },
    ],
    inStock: true,
    stock: 100,
    featured: false,
  },
  {
    id: 'mug-platzi-1',
    name: 'Mug Platzi — Code & Coffee',
    category: 'accesorios',
    price: 35000,
    shortDescription: 'El café sabe mejor en tu taza favorita',
    fullDescription:
      'Pocillo de cerámica premium con impresión de alta definición. Resistente al microondas y lavaplatos. Tu compañero en cada sesión de código.',
    materials: 'Cerámica vitrificada 100%, capacidad 350ml',
    careInstructions: 'Apto para microondas y lavaplatos.',
    images: [
      'https://images.unsplash.com/photo-1514432324607-2e467f4af445?w=600&h=600&fit=crop',
    ],
    variants: [
      {
        color: 'blanco',
        hex: '#FFFFFF',
        image:
          'https://images.unsplash.com/photo-1514432324607-2e467f4af445?w=600&h=600&fit=crop',
      },
    ],
    inStock: true,
    stock: 50,
    featured: false,
  },
  {
    id: 'termo-platzi-1',
    name: 'Termo Platzi Hydro',
    category: 'accesorios',
    price: 125000,
    shortDescription: 'Mantén tu bebida a la temperatura perfecta',
    fullDescription:
      'Termo de acero inoxidable 500ml con doble pared aislante. Mantiene bebidas frías 24h o calientes 12h. Diseño minimalista y duradero.',
    materials: 'Acero inoxidable 18/8, aislamiento al vacío, tapa a prueba de derrames',
    careInstructions: 'Lavar a mano. No apto para lavaplatos.',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=600&fit=crop',
    ],
    variants: [
      {
        color: 'negro',
        hex: '#0A0A0A',
        image:
          'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop',
      },
      {
        color: 'blanco',
        hex: '#FFFFFF',
        image:
          'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=600&fit=crop',
      },
    ],
    inStock: true,
    stock: 12,
    featured: true,
  },
  {
    id: 'mochila-platzi-1',
    name: 'Mochila Platzi Tech Pack',
    category: 'accesorios',
    price: 249000,
    shortDescription: 'Para llevar tu productividad a cualquier lado',
    fullDescription:
      'Mochila con compartimentos inteligentes. Bolsillo acolchado para laptop 15", organizadores internos y correas ergonómicas.',
    materials: 'Nylon 1680D resistente al agua, forro repelente a agua',
    careInstructions: 'Limpiar con paño húmedo. Secar al aire.',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop',
    ],
    variants: [
      {
        color: 'negro',
        hex: '#0A0A0A',
        image:
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop',
      },
    ],
    inStock: true,
    stock: 8,
    featured: false,
  },
  {
    id: 'calcetines-platzi-1',
    name: 'Calcetines Platzi Pack (3)',
    category: 'ropa',
    price: 49000,
    shortDescription: 'Comodidad desde los pies',
    fullDescription:
      'Pack de 3 pares de calcetines de algodón con diseños únicos. Tejido transpirable y elástico duradero. Talla única 35-44.',
    materials: 'Algodón 80%, poliéster 18%, elastano 2%',
    careInstructions: 'Lavar en agua templada. Secar al aire.',
    images: [
      'https://images.unsplash.com/photo-1556821552-5ff63b1ce257?w=600&h=600&fit=crop',
    ],
    variants: [
      {
        color: 'negro',
        hex: '#0A0A0A',
        image:
          'https://images.unsplash.com/photo-1556821552-5ff63b1ce257?w=600&h=600&fit=crop',
      },
    ],
    inStock: true,
    stock: 40,
    featured: false,
  },
  {
    id: 'libreta-platzi-1',
    name: 'Libreta Platzi Premium A5',
    category: 'accesorios',
    price: 45000,
    shortDescription: 'Para tus mejores ideas',
    fullDescription:
      'Libreta de tapa dura con 200 páginas de papel de alta calidad. Página de notas, cinta marcapáginas y banda elástica.',
    materials: 'Tapa de cartón rígido, papel 90gsm, dimensiones A5',
    careInstructions: 'Uso en seco. Evitar humedad excesiva.',
    images: [
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=600&fit=crop',
      'https://images.unsplash.com/photo-1507842217343-583f7270bfba?w=600&h=600&fit=crop',
    ],
    variants: [
      {
        color: 'negro',
        hex: '#0A0A0A',
        image:
          'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=600&fit=crop',
      },
      {
        color: 'blanco',
        hex: '#FFFFFF',
        image:
          'https://images.unsplash.com/photo-1507842217343-583f7270bfba?w=600&h=600&fit=crop',
      },
    ],
    inStock: true,
    stock: 35,
    featured: false,
  },
  {
    id: 'mousepad-platzi-1',
    name: 'Mouse Pad Platzi Pro',
    category: 'accesorios',
    price: 55000,
    shortDescription: 'Superficie perfecta para tu ratón',
    fullDescription:
      'Mouse pad de tela con base de goma antideslizante. Bordes reforzados con stitching. Diseño geométrico con el logo de Platzi.',
    materials: 'Tela de microfibra, base de goma natural, dimensiones 360x260mm',
    careInstructions: 'Limpiar con paño seco. Lavar a mano si es necesario.',
    images: [
      'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=600&fit=crop',
    ],
    variants: [
      {
        color: 'negro',
        hex: '#0A0A0A',
        image:
          'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=600&fit=crop',
      },
    ],
    inStock: true,
    stock: 20,
    featured: false,
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(
  category: string
): Product[] {
  if (category === 'todo') return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured === true);
}

export function getRelatedProducts(productId: string, limit: number = 4): Product[] {
  const product = getProductById(productId);
  if (!product) return [];

  return PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== productId
  ).slice(0, limit);
}
