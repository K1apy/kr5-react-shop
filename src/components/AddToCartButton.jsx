export default function AddToCartButton({ product, onAdd, ready = true }) {
  return (
    <button
      className="button button--small"
      type="button"
      data-action="add"
      disabled={!product.isAvailable || !ready}
      aria-label={`${product.isAvailable ? "В корзину" : "Нет в наличии"}: ${product.title}`}
      onClick={onAdd}
    >
      {product.isAvailable ? "В корзину" : "Нет в наличии"}
    </button>
  );
}
