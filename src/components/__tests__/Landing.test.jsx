import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { ProductProvider } from "../../context/ProductContext";
import Landing from "../Landing";

// Mock fetch
global.fetch = vi.fn();

const mockData = {
  store_info: [{ id: 1, name: 'Test Store', description: 'Test Desc', phone_number: '123-456' }],
  coffee: []
};

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <ProductProvider>
        {component}
      </ProductProvider>
    </BrowserRouter>
  );
};

test('renders landing page with store info', async () => {
  fetch.mockResolvedValueOnce({
    json: () => Promise.resolve(mockData.coffee)
  }).mockResolvedValueOnce({
    json: () => Promise.resolve(mockData.store_info)
  });

  renderWithProviders(<Landing />);

  expect(screen.getByText('Welcome to Test Store')).toBeInTheDocument();
  expect(screen.getByText('Test Desc')).toBeInTheDocument();
  expect(screen.getByText('📞 Call us at 123-456')).toBeInTheDocument();
});
