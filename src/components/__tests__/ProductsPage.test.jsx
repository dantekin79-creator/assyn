import { render, screen, fireEvent } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { ProductProvider } from "../../context/ProductContext";
import ProductsPage from "../ProductsPage";

global.fetch = vi.fn();

const mockProducts = [
  { id: '1', name: 'Coffee A', description: 'Desc A', origin: 'Origin A', price: 10 },
  { id: '2', name: 'Coffee B', description: 'Desc B', origin: 'Origin B', price: 12 }
];

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <ProductProvider>
        {component}
      </ProductProvider>
    </BrowserRouter>
  );
};

test('renders products and filters by search', async () => {
  fetch.mockResolvedValueOnce({
    json: () => Promise.resolve(mockProducts)
  }).mockResolvedValueOnce({
    json: () => Promise.resolve([])
  });

  renderWithProviders(<ProductsPage />);

  await screen.findByText('Coffee A');

  expect(screen.getByText('Coffee A')).toBeInTheDocument();
  expect(screen.getByText('Coffee B')).toBeInTheDocument();

  fireEvent.change(screen.getByPlaceholderText('Search products...'), { target: { value: 'Coffee A' } });

  expect(screen.getByText('Coffee A')).toBeInTheDocument();
  expect(screen.queryByText('Coffee B')).not.toBeInTheDocument();
});
