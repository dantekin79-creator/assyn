import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import Header from './components/Header';
import Landing from './components/Landing';
import AddForm from './components/AddForm';
import ProductsPage from './components/ProductsPage';

function App() {
  return (
    <ProductProvider>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/add" element={<AddForm />} />
          <Route path="/products" element={<ProductsPage />} />
        </Routes>
      </Router>
    </ProductProvider>
  );
}

export default App;
