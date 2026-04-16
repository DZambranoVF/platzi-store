'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CartItem, CartState, ProductColor, ProductSize } from '@/types';
import { getCartItemKey, calculateShipping } from '@/lib/utils';
import { getProductById } from '@/data/products';

interface CartContextType {
  state: CartState;
  addItem: (
    productId: string,
    color: ProductColor,
    size: ProductSize | undefined,
    quantity: number
  ) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getShippingCost: () => number;
  getTotalWithShipping: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

type CartAction =
  | {
      type: 'ADD_ITEM';
      payload: {
        productId: string;
        color: ProductColor;
        size: ProductSize | undefined;
        quantity: number;
      };
    }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { itemId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_FROM_STORAGE'; payload: CartItem[] };

const initialState: CartState = {
  items: [],
  total: 0,
  itemCount: 0,
};

function calculateTotal(items: CartItem[]): number {
  return items.reduce((acc, item) => acc + item.price * item.quantity, 0);
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { productId, color, size, quantity } = action.payload;
      const product = getProductById(productId);
      if (!product) return state;

      const itemKey = getCartItemKey(productId, color, size);
      const existingItem = state.items.find((item) => item.id === itemKey);

      let items: CartItem[];
      if (existingItem) {
        items = state.items.map((item) =>
          item.id === itemKey ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        items = [
          ...state.items,
          {
            id: itemKey,
            productId,
            quantity,
            selectedColor: color,
            selectedSize: size,
            price: product.price,
            product,
          },
        ];
      }

      return {
        items,
        total: calculateTotal(items),
        itemCount: items.reduce((acc, item) => acc + item.quantity, 0),
      };
    }

    case 'REMOVE_ITEM': {
      const items = state.items.filter((item) => item.id !== action.payload);
      return {
        items,
        total: calculateTotal(items),
        itemCount: items.reduce((acc, item) => acc + item.quantity, 0),
      };
    }

    case 'UPDATE_QUANTITY': {
      const { itemId, quantity } = action.payload;
      if (quantity <= 0) {
        return cartReducer(state, { type: 'REMOVE_ITEM', payload: itemId });
      }

      const items = state.items.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      );
      return {
        items,
        total: calculateTotal(items),
        itemCount: items.reduce((acc, item) => acc + item.quantity, 0),
      };
    }

    case 'CLEAR_CART': {
      return initialState;
    }

    case 'LOAD_FROM_STORAGE': {
      const items = action.payload;
      return {
        items,
        total: calculateTotal(items),
        itemCount: items.reduce((acc, item) => acc + item.quantity, 0),
      };
    }

    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('platzi-cart');
    if (saved) {
      try {
        const items = JSON.parse(saved) as CartItem[];
        dispatch({ type: 'LOAD_FROM_STORAGE', payload: items });
      } catch (error) {
        console.error('Failed to load cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('platzi-cart', JSON.stringify(state.items));
  }, [state.items]);

  const addItem = (
    productId: string,
    color: ProductColor,
    size: ProductSize | undefined,
    quantity: number
  ) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { productId, color, size, quantity },
    });
  };

  const removeItem = (itemId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: itemId });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { itemId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const getCartTotal = () => state.total;
  const getShippingCost = () => calculateShipping(state.total);
  const getTotalWithShipping = () => state.total + getShippingCost();

  return (
    <CartContext.Provider
      value={{
        state,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getCartTotal,
        getShippingCost,
        getTotalWithShipping,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
