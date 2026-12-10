import { describe, it, expect, beforeEach } from 'vitest';
import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { CartProvider, useCart } from '../CartContext';
const wrapper = ({ children }: { children: React.ReactNode }) => <CartProvider>{children}</CartProvider>;
describe('CartContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });
  const item = { id: 'roundneck', name: 'Roundneck', price: 35000, category: 'Tops' as const, image: '/Rex Apex Tee Display.webp', description: '' };
  it('adds item and updates count/total', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => result.current.addItem(item, 1));
    expect(result.current.count).toBe(1);
    expect(result.current.total).toBe(35000);
  });
  it('increments qty on duplicate adds', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => {
      result.current.addItem(item, 1);
      result.current.addItem(item, 2);
    });
    const cartItem = result.current.items.find(i => i.id === item.id)!;
    expect(cartItem.qty).toBe(3);
    expect(result.current.total).toBe(35000 * 3);
  });
  it('respects maximum quantity', () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    act(() => result.current.addItem(item, 200));
    const cartItem = result.current.items.find(i => i.id === item.id)!;
    expect(cartItem.qty).toBe(99);
  });
});
