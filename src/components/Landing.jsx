import { useProducts } from '../context/ProductContext';
import { Link } from 'react-router-dom';

const Landing = () => {
  const { storeInfo, loading, error } = useProducts();

  if (loading) return <main><p>Loading...</p></main>;
  if (error) return <main><p className="error">Error: {error}</p></main>;

  return (
    <main>
      <section className="hero">
        <h1>Welcome to {storeInfo.name}</h1>
        <p className="hero-description">{storeInfo.description}</p>
        <p className="contact">📞 Call us at {storeInfo.phone_number}</p>
        <Link to="/products" className="cta-button">Browse Our Coffees</Link>
      </section>

      <section className="features">
        <div className="feature">
          <h3>☕ Premium Beans</h3>
          <p>Sourced from the finest origins around the world.</p>
        </div>
        <div className="feature">
          <h3>🛒 Easy Ordering</h3>
          <p>Manage your inventory with our admin portal.</p>
        </div>
        <div className="feature">
          <h3>🌟 Quality Assurance</h3>
          <p>Fresh, rich flavors in every cup.</p>
        </div>
      </section>
    </main>
  );
};

export default Landing;
