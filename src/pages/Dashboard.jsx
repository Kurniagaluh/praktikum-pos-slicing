import { useState, useEffect } from 'react'; 
import ProductCard from '../components/ProductCard';
import CartPanel from '../components/CartPanel';

export default function Dashboard() {
  const products = [
    { id: 1, name: 'Kopi Arabika', price: 18000 },
    { id: 2, name: 'Kopi Robusta', price: 15000 },
    { id: 3, name: 'Roti Keju', price: 12000 },
    { id: 4, name: 'Donat Coklat', price: 10000 },
    { id: 5, name: 'Jus Alpukat', price: 20000 },
    { id: 6, name: 'Air Mineral', price: 5000 }
  ];

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('dreams-pos-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('dreams-pos-cart', JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, qty: 1 }];
      }
    });
  };

  const handleRemoveFromCart = (id) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== id));
  };

  return (
    <div className="dashboard-layout">
      <div className="main-content">
        <h2>Daftar Produk</h2>
        <div className="products-grid">
          {products.map((p) => (
            <ProductCard 
              key={p.id} 
              product={p} 
              onAddToCart={handleAddToCart} 
            />
          ))}
        </div>
      </div>
      <CartPanel cartItems={cart} onRemoveItem={handleRemoveFromCart} />
    </div>
  );
}