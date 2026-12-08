import { useRef, useState } from "react";
import { MAX_QUANTITY } from "../utils/productUtils";
export default function QuantityControl({
  product,
  quantity,
  onChange,
  onInvalid,
}) {
  const [draft, setDraft] = useState(null);
  const input = useRef(null);
  const commit = () => {
    const text = draft ?? String(quantity);
    const number = Number(text);
    setDraft(null);
    if (
      !text ||
      !Number.isInteger(number) ||
      number < 1 ||
      number > MAX_QUANTITY
    ) {
      onInvalid();
      return;
    }
    onChange(number);
  };
  return (
    <div className="quantity-control">
      <button
        className="quantity-control__button"
        type="button"
        data-action="decrease"
        disabled={quantity <= 1}
        aria-label={`Уменьшить количество: ${product.title}`}
        onClick={() => {
          onChange(quantity - 1);
          if (quantity === 2) input.current?.focus();
        }}
      >
        −
      </button>
      <label className="visually-hidden" htmlFor={`quantity-${product.id}`}>
        Количество: {product.title}
      </label>
      <input
        ref={input}
        className="quantity-control__input"
        id={`quantity-${product.id}`}
        type="number"
        inputMode="numeric"
        min="1"
        max={MAX_QUANTITY}
        step="1"
        value={draft ?? String(quantity)}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            commit();
          }
        }}
      />
      <button
        className="quantity-control__button"
        type="button"
        data-action="increase"
        disabled={quantity >= MAX_QUANTITY}
        aria-label={`Увеличить количество: ${product.title}`}
        onClick={() => {
          onChange(quantity + 1);
          if (quantity === MAX_QUANTITY - 1) input.current?.focus();
        }}
      >
        +
      </button>
    </div>
  );
}
