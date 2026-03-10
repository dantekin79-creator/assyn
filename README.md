# Coffee R Us Admin Portal

A modern React-based e-commerce administrator portal for managing coffee products. Built with Vite, featuring client-side routing, state management, and a responsive design.

## Features

- **Landing Page**: Welcome page with store information and feature highlights.
- **Add Product**: Form to add new coffee products with name, description, origin, and price.
- **Product Management**: View, edit, and delete products. Inline editing for price and details.
- **Search Functionality**: Dynamically search products by name or description.
- **Responsive Design**: Fully responsive with mobile-first approach, including hamburger menu.
- **Data Persistence**: Simulated backend using JSON Server for CRUD operations.
- **Modern UI**: Coffee-themed colors with gradients, shadows, and animations.

## Technologies Used

- **Frontend**: React 19, React Router DOM, CSS3
- **Build Tool**: Vite
- **Backend Simulation**: JSON Server
- **Testing**: Vitest, React Testing Library
- **State Management**: React Context API with hooks

## Setup Instructions

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/dantekin79-creator/assyn.git
   cd assyn
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start JSON Server (backend):
   ```bash
   npm run server
   ```
   This starts the server on `http://localhost:3001`.

4. In a new terminal, start the React app:
   ```bash
   npm run dev
   ```
   The app will run on `http://localhost:5174`.

## Usage

- Navigate between pages using the header menu.
- On mobile, use the hamburger menu to access navigation.
- Add products via the "Add Product" form.
- View and manage products on the "Products" page.
- Search products in real-time.

## Testing

Run tests with:
```bash
npm test
```

Tests cover component rendering, user interactions, form submissions, and routing.

## Project Structure

```
src/
├── components/
│   ├── __tests__/          # Component tests
│   ├── Header.jsx          # Navigation header
│   ├── Landing.jsx         # Home page
│   ├── AddForm.jsx         # Add product form
│   ├── ProductsPage.jsx    # Products list with search
│   └── ProductItem.jsx     # Individual product display/edit
├── context/
│   └── ProductContext.jsx  # Global state management
├── data/
│   └── mockData.js         # Initial data (not used in final version)
├── test/
│   └── setup.js            # Test setup
├── App.jsx                 # Main app with routing
├── main.jsx                # Entry point
└── index.css               # Global styles
```

## Known Limitations

- No authentication or authorization.
- Data is not persisted beyond the JSON Server session.
- Limited error handling for edge cases.
- No image uploads for products.
- Search is client-side only.

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make changes and test.
4. Submit a pull request.

## License

This project is for educational purposes.
