import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Product } from '../data/products';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
          {discount > 0 && (
            <span className="discount-badge">-{discount}%</span>
          )}
          {!product.inStock && (
            <div className="out-of-stock">
              <span>Out of Stock</span>
            </div>
          )}
        </div>
        
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <div className="product-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <i
                  key={i}
                  className={`fas fa-star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                ></i>
              ))}
            </div>
            <span className="rating-text">({product.reviews})</span>
          </div>
          
          <div className="product-price">
            <span className="current-price">${product.price}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="original-price">${product.originalPrice}</span>
            )}
          </div>
          
          <div className="product-actions">
            <button 
              className={`btn btn-primary add-to-cart ${!product.inStock ? 'disabled' : ''}`}
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <i className="fas fa-shopping-cart"></i>
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
