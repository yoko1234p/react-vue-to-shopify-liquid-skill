// React ProductCard Component (Before conversion)
import React from 'react';
import PropTypes from 'prop-types';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  const { id, title, price, compareAtPrice, image, url, available } = product;

  const handleAddToCart = () => {
    if (available) {
      onAddToCart(id);
    }
  };

  const discount = compareAtPrice && price < compareAtPrice
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : null;

  return (
    <article className="product-card" data-product-id={id}>
      <a href={url} className="product-card__link">
        <div className="product-card__image-wrapper">
          <img
            src={image}
            alt={title}
            className="product-card__image"
            loading="lazy"
          />
          {discount && (
            <span className="product-card__badge">-{discount}%</span>
          )}
        </div>

        <div className="product-card__info">
          <h3 className="product-card__title">{title}</h3>

          <div className="product-card__price">
            {compareAtPrice && (
              <span className="product-card__price--compare">
                ${compareAtPrice.toFixed(2)}
              </span>
            )}
            <span className="product-card__price--current">
              ${price.toFixed(2)}
            </span>
          </div>
        </div>
      </a>

      <button
        onClick={handleAddToCart}
        className={`product-card__button ${!available ? 'disabled' : ''}`}
        disabled={!available}
        aria-label={`Add ${title} to cart`}
      >
        {available ? 'Add to Cart' : 'Sold Out'}
      </button>
    </article>
  );
};

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    compareAtPrice: PropTypes.number,
    image: PropTypes.string.isRequired,
    url: PropTypes.string.isRequired,
    available: PropTypes.bool.isRequired
  }).isRequired,
  onAddToCart: PropTypes.func.isRequired
};

export default ProductCard;
