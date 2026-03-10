import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { ProductProvider } from '../context/ProductContext';
import App from '../App';

global.fetch = vi.fn();

const mockData = {
  store_info: [{ id: 1, name: 'Test Store', description: 'Desc', phone_number: '123' }],
  coffee: []
};

const renderApp = (initialRoute = '/') => {
  fetch.mockResolvedValueOnce({
    json: () => Promise.resolve(mockData.coffee)
  }).mockResolvedValueOnce({
    json: () => Promise.resolve(mockData.store_info)
  });

  // Note: App already has BrowserRouter, so no need to wrap
  return render(
    <ProductProvider>
      <App />
    </ProductProvider>
  );
};

test('renders home route', async () => {
  renderApp('/');

  await screen.findByText('Welcome to Test Store');
  expect(screen.getByText('Welcome to Test Store')).toBeInTheDocument();
});

test('renders add route', async () => {
  renderApp('/add');

  await screen.findByText('Add New Product');
  expect(screen.getByText('Add New Product')).toBeInTheDocument();
});

test('renders products route', async () => {
  renderApp('/products');

  await screen.findByPlaceholderText('Search products...');
  expect(screen.getByPlaceholderText('Search products...')).toBeInTheDocument();
});
