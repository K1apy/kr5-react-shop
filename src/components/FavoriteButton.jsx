export default function FavoriteButton({ product, selected, onToggle }) {
  return (
    <button
      className={`favorite-button${selected ? " is-selected" : ""}`}
      type="button"
      data-action="favorite"
      aria-label={`${selected ? "Убрать из избранного" : "В избранное"}: ${product.title}`}
      aria-pressed={selected}
      onClick={onToggle}
    >
      <span aria-hidden="true">{selected ? "♥" : "♡"}</span>
    </button>
  );
}
