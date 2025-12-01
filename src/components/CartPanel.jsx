export default function CartPanel({ cartItems, onRemoveItem }) {
  const total = cartItems.reduce((sum, item) => sum + (item.qty * item.price), 0); //menghitung total harga secara otomatis

  return (
    <div className="cart-panel">
      <h2>Keranjang Belanja</h2>
      
      <div className="cart-items">
        {cartItems.length === 0 ? (
          <p style={{textAlign: 'center', color: '#888'}}>Keranjang kosong</p>
        ) : (
          cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div>
                <div className="item-name">{item.name}</div>
                <div className="item-meta">
                  x{item.qty} • Rp{item.price.toLocaleString()}
                </div>
              </div>
              <button 
                className="remove-btn"
                onClick={() => onRemoveItem(item.id)}
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
      
      <div className="cart-total">
        <span>Total:</span>
        <strong>Rp{total.toLocaleString()}</strong>
      </div>
      <button className="checkout-btn">Checkout</button>
    </div>
  );
}