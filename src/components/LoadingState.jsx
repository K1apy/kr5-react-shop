export default function LoadingState({ cards = false }) {
  return (
    <div className="loading-state" aria-busy="true">
      <p role="status">Загружаем товары…</p>
      {cards && (
        <div className="products-grid skeleton-grid" aria-hidden="true">
          {[1, 2, 3].map((id) => (
            <div className="skeleton-card" key={id}>
              <div className="skeleton skeleton-picture" />
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
