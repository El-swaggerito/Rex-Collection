import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { Product } from '../types/product';
import { priceListProducts } from '../data/pricelist';
type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  imageFit?: 'cover' | 'contain';
  qty: number;
  category?: Product['category'];
  variant?: string;
};
type CartState = {
  items: CartItem[];
  count: number;
  total: number;
};
type CartAction =
  | { type: 'ADD'; item: Omit<CartItem, 'qty'>; qty?: number }
  | { type: 'INC'; id: string; delta?: number }
  | { type: 'DEC'; id: string; delta?: number }
  | { type: 'REMOVE'; id: string; variant?: string }
  | { type: 'CLEAR' }
  | { type: 'LOAD'; state: CartState };
const MAX_QTY = 99;
const STORAGE_KEY = 'rex_cart';
function calcTotals(items: CartItem[]) {
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return { count, total };
}
function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'LOAD':
      return action.state;
    case 'ADD': {
      const qty = Math.min(action.qty ?? 1, MAX_QTY);
      const idx = state.items.findIndex(i => i.id === action.item.id && i.variant === action.item.variant);
      const items = [...state.items];
      if (idx >= 0) {
        const existing = items[idx];
        const newQty = Math.min(existing.qty + qty, MAX_QTY);
        items[idx] = { ...existing, qty: newQty };
      } else {
        items.push({ ...action.item, qty });
      }
      const totals = calcTotals(items);
      return { items, ...totals };
    }
    case 'INC': {
      const items = state.items.map(i => i.id === action.id ? { ...i, qty: Math.min(i.qty + (action.delta ?? 1), MAX_QTY) } : i);
      return { items, ...calcTotals(items) };
    }
    case 'DEC': {
      const items = state.items.map(i => i.id === action.id ? { ...i, qty: Math.max(i.qty - (action.delta ?? 1), 0) } : i).filter(i => i.qty > 0);
      return { items, ...calcTotals(items) };
    }
    case 'REMOVE': {
      const items = state.items.filter(i => !(i.id === action.id && i.variant === action.variant));
      return { items, ...calcTotals(items) };
    }
    case 'CLEAR':
      return { items: [], count: 0, total: 0 };
    default:
      return state;
  }
}
type CartContextValue = CartState & {
  addItem: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
  inc: (id: string, delta?: number) => void;
  dec: (id: string, delta?: number) => void;
  remove: (id: string, variant?: string) => void;
  clear: () => void;
};
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], count: 0, total: 0 });
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: CartState = JSON.parse(raw);
        // Re-resolve images from the catalog so saved carts survive asset renames.
        const items = parsed.items.map(i => {
          const p = priceListProducts.find(x => x.id === i.id);
          return p ? { ...i, image: p.image } : i;
        });
        dispatch({ type: 'LOAD', state: { ...parsed, items } });
      }
    } catch (err) { void err; }
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) { void err; }
  }, [state]);
  const value: CartContextValue = {
    ...state,
    addItem: (item, qty) => {
      if (!item.id || !item.name || !item.image || !(item.price > 0)) return;
      dispatch({ type: 'ADD', item, qty });
    },
    inc: (id, delta) => dispatch({ type: 'INC', id, delta }),
    dec: (id, delta) => dispatch({ type: 'DEC', id, delta }),
    remove: (id, variant) => dispatch({ type: 'REMOVE', id, variant }),
    clear: () => dispatch({ type: 'CLEAR' })
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
