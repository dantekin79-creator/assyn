import { useState } from 'react';
import { useProducts } from '../context/ProductContext';

const ProductItem = ({ product }) => {
  const { updateProduct, deleteProduct } = useProducts();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...product });

  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateProduct(product.id, { ...editData, price: parseFloat(editData.price) });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({ ...product });
    setIsEditing(false);
  };

  return (
    <div className="product-item">
      {isEditing ? (
        <div>
          <input name="name" value={editData.name} onChange={handleEditChange} />
          <input name="description" value={editData.description} onChange={handleEditChange} />
          <input name="origin" value={editData.origin} onChange={handleEditChange} />
          <input name="price" type="number" value={editData.price} onChange={handleEditChange} />
          <button onClick={handleSave}>Save</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      ) : (
        <div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <p>Origin: {product.origin}</p>
          <p className="price">Price: ${product.price}</p>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => deleteProduct(product.id)}>Delete</button>
        </div>
      )}
    </div>
  );
};

export default ProductItem;
