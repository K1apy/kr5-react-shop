import { money } from "../utils/productUtils";
export default function Totals({ totals, withShipping = false }) {
  return (
    <dl className="totals" aria-live="polite" aria-atomic="true">
      <div>
        <dt>Товары ({totals.count} шт.)</dt>
        <dd>{money(totals.subtotal)}</dd>
      </div>
      <div>
        <dt>Скидка GREEN10</dt>
        <dd>{totals.discount ? `−${money(totals.discount)}` : "—"}</dd>
      </div>
      {withShipping && (
        <div>
          <dt>Доставка</dt>
          <dd>{totals.shipping ? money(totals.shipping) : "Бесплатно"}</dd>
        </div>
      )}
      <div className="totals__total">
        <dt>Итого</dt>
        <dd>{money(totals.total)}</dd>
      </div>
    </dl>
  );
}
