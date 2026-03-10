import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { ProductProvider } from "../../context/ProductContext";
import AddForm from "../AddForm";

// Mock fetch and navigate
global.fetch = vi.fn();
const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <ProductProvider>
        {component}
      </ProductProvider>
    </BrowserRouter>
  );
};

test('submits form and navigates', async () => {
  fetch.mockResolvedValueOnce({
    json: () => Promise.resolve({ id: '1', name: 'New Coffee', description: 'Desc', origin: 'Origin', price: 10 })
  });

  renderWithProviders(<AddForm />);

  fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'New Coffee' } });
  fireEvent.change(screen.getByPlaceholderText('Description'), { target: { value: 'Desc' } });
  fireEvent.change(screen.getByPlaceholderText('Origin'), { target: { value: 'Origin' } });
  fireEvent.change(screen.getByPlaceholderText('Price'), { target: { value: '10' } });

  fireEvent.click(screen.getByText('Add Product'));

  await waitFor(() => {
    expect(fetch).toHaveBeenCalledWith('http://localhost:3001/coffee', expect.any(Object));
    expect(mockNavigate).toHaveBeenCalledWith('/products');
  });
});
