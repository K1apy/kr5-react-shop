import { Link } from "react-router-dom";
import { CATEGORIES, money } from "../utils/productUtils";
import ProductImage from "./ProductImage";
import FavoriteButton from "./FavoriteButton";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({
  product,
  isFavorite,
  onFavorite,
  onAdd,
}) {
  return (
    <article
      className={`product-card${product.oldPrice !== null ? " product-card--discount" : ""}`}
      data-product-id={product.id}
    >
      <div className="product-card__picture">
        <span className="product-card__badge">{product.badge}</span>
        <ProductImage product={product} />
        <FavoriteButton
          product={product}
          selected={isFavorite}
          onToggle={onFavorite}
        />
      </div>
      <div className="product-card__body">
        <p className="eyebrow">{CATEGORIES[product.category]}</p>
        <h3 className="product-card__title">
          <Link to={`/catalog/${product.id}`}>{product.title}</Link>
        </h3>
        <p className="product-card__description">{product.description}</p>
        <p
          className={`availability${product.isAvailable ? "" : " availability--missing"}`}
        >
          {product.isAvailable ? "В наличии" : "Нет в наличии"}
        </p>
        <div className="product-card__bottom">
          <p className="product-card__price">
            {money(product.price)}
            {product.oldPrice !== null && (
              <del className="product-card__old-price">
                {money(product.oldPrice)}
              </del>
            )}
          </p>
        </div>
        <div className="product-card__actions">
          <AddToCartButton product={product} onAdd={onAdd} />
          <Link
            className="product-card__link"
            to={`/catalog/${product.id}`}
            aria-label={`Подробнее: ${product.title}`}
          >
            Подробнее ↗
          </Link>
        </div>
      </div>
    </article>
  );
}
