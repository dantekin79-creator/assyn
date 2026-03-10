import { createContext, useContext, useState, useEffect } from 'react';

const ProductContext = createContext();

// API base URL for JSON Server
const API_BASE = 'http://localhost:3001';

export const useProducts = () => {
  return useContext(ProductContext);
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [storeInfo, setStoreInfo] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data on component mount
  useEffect(() => {
    fetchData();
  }, []);

  // Function to fetch products and store info from API
  const fetchData = async () => {
    try {
      // Parallel fetch for efficiency
      const [productsRes, storeRes] = await Promise.all([
        fetch(`${API_BASE}/coffee`),
        fetch(`${API_BASE}/store_info`)
      ]);
      const productsData = await productsRes.json();
      const storeData = await storeRes.json();
      setProducts(productsData);
      setStoreInfo(storeData[0]); // Assuming single store
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Add new product via POST
  const addProduct = async (product) => {
    try {
      const response = await fetch(`${API_BASE}/coffee`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });
      const newProduct = await response.json();
      setProducts(prev => [...prev, newProduct]);
    } catch (err) {
      setError(err.message);
    }
  };

  // Update product via PATCH
  const updateProduct = async (id, updatedProduct) => {
    try {
      const response = await fetch(`${API_BASE}/coffee/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProduct)
      });
      const updated = await response.json();
      setProducts(prev => prev.map(p => p.id === id ? updated : p));
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete product via DELETE
  const deleteProduct = async (id) => {
    try {
      await fetch(`${API_BASE}/coffee/${id}`, { method: 'DELETE' });
      setProducts(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  // Search products by name or description
  const searchProducts = (query) => {
    if (!query) return products;
    return products.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) || 
      p.description.toLowerCase().includes(query.toLowerCase())
    );
  };

  return (
    <ProductContext.Provider value={{ 
      products, 
      storeInfo, 
      loading, 
      error, 
      addProduct, 
      updateProduct, 
      deleteProduct, 
      searchProducts 
    }}>
      {children}
    </ProductContext.Provider>
  );
};
