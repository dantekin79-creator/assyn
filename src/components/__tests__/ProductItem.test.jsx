import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { ProductProvider } from "../../context/ProductContext";
import ProductItem from "../ProductItem";

global.fetch = vi.fn();

const mockProduct = { id: '1', name: 'Test Coffee', description: 'Test Desc', origin: 'Test Origin', price: 10 };

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <ProductProvider>
        {component}
      </ProductProvider>
    </BrowserRouter>
  );
};

test('renders product and toggles edit', () => {
  renderWithProviders(<ProductItem product={mockProduct} />);

  expect(screen.getByText('Test Coffee')).toBeInTheDocument();
  expect(screen.getByText('Price: $10')).toBeInTheDocument();

  fireEvent.click(screen.getByText('Edit'));

  expect(screen.getByDisplayValue('Test Coffee')).toBeInTheDocument();
});

test('saves edited product', async () => {
  fetch.mockResolvedValueOnce({
    json: () => Promise.resolve({ ...mockProduct, name: 'Updated Coffee' })
  });

  renderWithProviders(<ProductItem product={mockProduct} />);

  fireEvent.click(screen.getByText('Edit'));
  fireEvent.change(screen.getByDisplayValue('Test Coffee'), { target: { value: 'Updated Coffee' } });
  fireEvent.click(screen.getByText('Save'));

  await waitFor(() => {
    expect(fetch).toHaveBeenCalledWith('http://localhost:3001/coffee/1', expect.any(Object));
  });
});
