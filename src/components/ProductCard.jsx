export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">☕</div>
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">Rp{product.price.toLocaleString()}</p>
      
      <button 
        className="add-btn" 
        onClick={() => onAddToCart(product)}
      >
        +
      </button>
    </div>
  );
}