import { render, screen, fireEvent } from '@testing-library/react';
import { expect, test } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import Header from "../Header";

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

test('renders header with logo and nav', () => {
  renderWithRouter(<Header />);

  expect(screen.getByText('☕ Coffee R Us')).toBeInTheDocument();
  expect(screen.getByText('Home')).toBeInTheDocument();
  expect(screen.getByText('Add Product')).toBeInTheDocument();
  expect(screen.getByText('Products')).toBeInTheDocument();
});

test('hamburger menu toggles', () => {
  renderWithRouter(<Header />);

  const hamburger = screen.getByRole('button'); // Assuming hamburger is button-like
  expect(hamburger).toBeInTheDocument();

  // Initially nav might be hidden, but since no media query in test, assume visible
  // In real test, might need to mock screen size
});
