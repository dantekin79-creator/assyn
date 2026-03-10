import { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductItem from './ProductItem';

const ProductsPage = () => {
  const { products, searchProducts, loading, error } = useProducts();
  const [searchQuery, setSearchQuery] = useState('');
  const filteredProducts = searchProducts(searchQuery);

  if (loading) return <main><p>Loading...</p></main>;
  if (error) return <main><p className="error">Error: {error}</p></main>;

  return (
    <main>
      <input
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <div className="product-list">
        {filteredProducts.map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
};

export default ProductsPage;
