import { Link } from "react-router-dom";
import { useShop } from "../hooks/useShop";
import { calculateTotals, money } from "../utils/productUtils";
import Totals from "./Totals";
import LoadingState from "./LoadingState";
import ErrorState from "./ErrorState";
export default function OrderSummary({ delivery, isOrder }) {
  const { products, cart, promo, status, error, reloadProducts } = useShop();
  const totals = calculateTotals(
    products,
    cart,
    promo,
    isOrder ? delivery : "pickup",
  );
  return (
    <aside className="order-summary">
      <p className="eyebrow">Ваш выбор</p>
      <h2>{isOrder ? "В заявке" : "В корзине"}</h2>
      {status === "loading" && <LoadingState />}
      {status === "error" && (
        <ErrorState message={error} onRetry={reloadProducts} />
      )}
      {status === "ready" && !totals.lines.length && (
        <>
          <p className="order-cart-empty">
            Корзина пуста. Добавьте товар или выберите тему вопроса, если нужна
            консультация.
          </p>
          <Link className="button button--small" to="/catalog">
            Выбрать товары ↗
          </Link>
        </>
      )}
      {status === "ready" && totals.lines.length > 0 && (
        <>
          <ul className="order-items">
            {totals.lines.map(({ product, quantity }) => (
              <li key={product.id}>
                {product.title} × {quantity} — {money(product.price * quantity)}
              </li>
            ))}
          </ul>
          <Totals totals={totals} withShipping={isOrder} />
        </>
      )}
      <Link className="text-link" to="/cart">
        Изменить корзину ↗
      </Link>
    </aside>
  );
}
