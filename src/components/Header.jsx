import { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  // State to manage mobile menu visibility
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle function for hamburger menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header>
      {/* Logo/Brand */}
      <div className="logo">☕ Coffee R Us</div>
      {/* Navigation links with conditional class for mobile dropdown */}
      <nav className={isMenuOpen ? 'open' : ''}>
        <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
        <Link to="/add" onClick={() => setIsMenuOpen(false)}>Add Product</Link>
        <Link to="/products" onClick={() => setIsMenuOpen(false)}>Products</Link>
      </nav>
      {/* Hamburger button for mobile, with open class for animation */}
      <div className={`hamburger ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </header>
  );
};

export default Header;
