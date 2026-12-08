export default function ErrorState({ message, onRetry }) {
  return (
    <section className="error-state" role="alert">
      <h2>Не удалось загрузить данные</h2>
      <p>{message}</p>
      <button className="button" type="button" onClick={onRetry}>
        Попробовать ещё раз
      </button>
    </section>
  );
}
