import { useRef, useState } from "react";
import { useShop } from "../hooks/useShop";
export default function PromoForm() {
  const { promo, setPromo, notify } = useShop();
  const [entered, setEntered] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const input = useRef(null);
  const code = entered ?? promo;
  const message =
    feedback?.text ?? (promo ? "Применён GREEN10: скидка 10% на товары." : "");
  function apply(event) {
    event.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (normalized !== "GREEN10") {
      setFeedback({
        error: true,
        text: normalized
          ? "Такой промокод не найден. Попробуйте GREEN10."
          : "Введите промокод GREEN10.",
      });
      input.current?.focus();
      return;
    }
    setPromo(normalized);
    setEntered(null);
    setFeedback(null);
    notify("Промокод применён. Скидка на товары — 10%.");
  }
  return (
    <form className="promo-form" onSubmit={apply}>
      <label htmlFor="promo-code">Промокод</label>
      <div className="promo-form__row">
        <input
          ref={input}
          id="promo-code"
          type="text"
          maxLength="20"
          autoComplete="off"
          value={code}
          aria-invalid={feedback?.error ? true : undefined}
          aria-describedby="promo-hint promo-message"
          onChange={(event) => {
            setEntered(event.target.value);
            setFeedback(null);
          }}
        />
        <button className="button button--small" type="submit">
          Применить
        </button>
      </div>
      <small id="promo-hint">Попробуйте GREEN10: скидка 10% на товары.</small>
      <p className="promo-message" id="promo-message" role="status">
        {message}
      </p>
      {promo && (
        <button
          className="text-button"
          type="button"
          onClick={() => {
            setPromo("");
            setEntered(null);
            setFeedback(null);
            notify("Промокод убран.");
            input.current?.focus();
          }}
        >
          Убрать промокод
        </button>
      )}
    </form>
  );
}
