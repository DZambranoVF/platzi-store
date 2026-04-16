// Product & Catalog Types
export type ProductCategory = 'todo' | 'ropa' | 'accesorios' | 'stickers';
export type ProductColor = 'negro' | 'blanco' | 'verde' | 'gris' | 'azul' | 'rojo';
export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductVariant {
  color: ProductColor;
  hex: string;
  image: string;
  availableSizes?: ProductSize[];
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number; // COP
  shortDescription: string;
  fullDescription: string;
  materials?: string;
  careInstructions?: string;
  images: string[];
  variants: ProductVariant[];
  sizes?: ProductSize[];
  inStock: boolean;
  stock: number; // available units
  featured?: boolean;
}

// Cart Types
export interface CartItem {
  id: string; // unique per product + color + size combo
  productId: string;
  quantity: number;
  selectedColor: ProductColor;
  selectedSize?: ProductSize;
  price: number; // price at time of addition
  product?: Product;
}

export interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
}

// Checkout Types
export type CheckoutStep = 1 | 2 | 3 | 4;

export interface PersonalData {
  name: string;
  email: string;
  phone: string;
}

export interface AddressData {
  department: string;
  city: string;
  address: string;
  complement?: string;
  postalCode?: string;
  references?: string;
}

export interface PaymentData {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string; // MM/YY
  cvv: string;
}

export interface CheckoutFormData {
  step1: PersonalData & { errors: Record<string, string> };
  step2: AddressData & { errors: Record<string, string> };
  step3: PaymentData & { errors: Record<string, string> };
}

export interface CheckoutContextType {
  currentStep: CheckoutStep;
  formData: CheckoutFormData;
  setCurrentStep: (step: CheckoutStep) => void;
  updateStep1: (data: PersonalData) => void;
  updateStep2: (data: AddressData) => void;
  updateStep3: (data: PaymentData) => void;
  canAdvance: (step: CheckoutStep) => boolean;
  getStepErrors: (step: CheckoutStep) => Record<string, string>;
  reset: () => void;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  personalData: PersonalData;
  addressData: AddressData;
  paymentData: Omit<PaymentData, 'cardNumber' | 'cvv'> & {
    cardNumberLast4: string;
  };
  createdAt: Date;
  estimatedDelivery: Date;
}
