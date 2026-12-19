import { expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CartProvider, useCart } from '../context/CartContext';
import { ToastProvider } from '../components/ToastProvider';
import { ProductDetailPage } from './ProductDetailPage';

function CartSummary() {
  const { items, total } = useCart();
  return <output>{items.map(i => i.variant).join(', ')} {total}</output>;
}

it('requires a cap colour and keeps different colours separate in the cart', () => {
  localStorage.clear();
  render(<MemoryRouter initialEntries={['/product/rex-skull-cap']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <CartProvider>
      <ToastProvider>
        <Routes>
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
        <CartSummary />
      </ToastProvider>
    </CartProvider>
  </MemoryRouter>);
  expect(screen.getByRole('button', { name: 'Select Color' }).hasAttribute('disabled')).toBe(true);
  for (const colour of ['Black', 'Pink', 'Ash', 'White']) {
    fireEvent.click(screen.getByRole('button', { name: colour }));
    expect(screen.getByAltText('Rex Skull Cap - ' + colour).getAttribute('src')).toBe('/rex-skull-cap-' + colour.toLowerCase() + '.jpeg');
    fireEvent.click(screen.getByRole('button', { name: 'Add to Cart' }));
  }
  expect(screen.getByRole('status').textContent).toBe('One size · Black, One size · Pink, One size · Ash, One size · White 40000');
});
