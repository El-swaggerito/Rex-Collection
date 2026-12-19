import { expect, it } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CartProvider, useCart } from '../context/CartContext';
import { ToastProvider } from '../components/ToastProvider';
import { ProductDetailPage } from './ProductDetailPage';

function CartSummary() {
  const { items, total } = useCart();
  return <output>{JSON.stringify({ items, total })}</output>;
}

it('shows the matching tank top in the gallery and cart for each colour', () => {
  localStorage.clear();
  render(<MemoryRouter initialEntries={['/product/tanktop']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <CartProvider>
      <ToastProvider>
        <Routes>
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
        <CartSummary />
      </ToastProvider>
    </CartProvider>
  </MemoryRouter>);
  expect(screen.getByAltText('Tanktop - All colours').getAttribute('src')).toBe('/rex-tanktop-overview.jpeg');
  fireEvent.click(screen.getByRole('button', { name: 'M' }));
  const colours = ['Black', 'White', 'Red'];
  for (const colour of colours) {
    fireEvent.click(screen.getByRole('button', { name: colour }));
    const image = '/rex-tanktop-' + colour.toLowerCase() + '.jpeg';
    expect(screen.getByAltText('Tanktop - ' + colour).getAttribute('src')).toBe(image);
    fireEvent.click(screen.getByRole('button', { name: 'Add to Cart' }));
    const cart = JSON.parse(screen.getByRole('status').textContent!);
    expect(cart.items).toContainEqual(expect.objectContaining({ id: 'tanktop', variant: 'M · ' + colour, image, price: 25000 }));
  }
  expect(JSON.parse(screen.getByRole('status').textContent!).total).toBe(75000);
});
