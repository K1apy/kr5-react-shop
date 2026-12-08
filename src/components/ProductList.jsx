import { useShop } from "../hooks/useShop";
import ProductCard from "./ProductCard";
export default function ProductList({ products, catalog = false }) {
  const { favorites, toggleFavorite, addToCart } = useShop();
  return (
    <div className={`products-grid${catalog ? " products-grid--catalog" : ""}`}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          onFavorite={() => toggleFavorite(product.id)}
          onAdd={() => addToCart(product.id)}
        />
      ))}
    </div>
  );
}
