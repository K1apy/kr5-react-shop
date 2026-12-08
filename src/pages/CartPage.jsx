import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../hooks/useShop";
import { money } from "../utils/productUtils";
import PageHeading from "../components/PageHeading";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import ProductImage from "../components/ProductImage";
import QuantityControl from "../components/QuantityControl";
import Totals from "../components/Totals";
import PromoForm from "../components/PromoForm";

export default function CartPage() {
  const shop = useShop();
  const heading = useRef(null);
  const empty = useRef(null);
  const restoreFocus = useRef(false);
  useEffect(() => {
    if (!restoreFocus.current) return;
    restoreFocus.current = false;
    if (heading.current) heading.current.focus();
    else empty.current?.querySelector("a")?.focus();
  }, [shop.totals.lines.length]);
  return (
    <>
      <PageHeading
        eyebrow="Всё выбранное рядом"
        title="Ваша корзина"
        breadcrumb="Корзина"
      >
        Меняйте количество и проверяйте сумму. Это учебный магазин: оплаты здесь
        нет.
      </PageHeading>
      {shop.status === "loading" && <LoadingState />}
      {shop.status === "error" && (
        <ErrorState message={shop.error} onRetry={shop.reloadProducts} />
      )}
      {shop.status === "ready" && !shop.totals.lines.length && (
        <div ref={empty}>
          <EmptyState title="Корзина пока пуста" to="/catalog">
            Добавьте вещь из каталога — здесь появятся количество и итоговая
            сумма.
          </EmptyState>
        </div>
      )}
      {shop.status === "ready" && shop.totals.lines.length > 0 && (
        <div className="cart-layout">
          <section aria-labelledby="cart-items-title">
            <div className="section__heading">
              <h2 id="cart-items-title" tabIndex="-1" ref={heading}>
                Выбранные вещи
              </h2>
              <button
                className="text-button"
                type="button"
                onClick={() => {
                  restoreFocus.current = true;
                  shop.clearCart();
                }}
              >
                Очистить корзину
              </button>
            </div>
            <ul className="cart-items">
              {shop.totals.lines.map(({ product, quantity }) => (
                <li
                  className="cart-item"
                  key={product.id}
                  data-cart-id={product.id}
                >
                  <ProductImage
                    product={product}
                    className="cart-item__image"
                    sizes="90px"
                  />
                  <div className="cart-item__body">
                    <h3>
                      <Link to={`/catalog/${product.id}`}>{product.title}</Link>
                    </h3>
                    <p className="cart-item__unit-price">
                      {money(product.price)} за штуку
                    </p>
                    <div className="cart-item__bottom">
                      <QuantityControl
                        product={product}
                        quantity={quantity}
                        onChange={(value) =>
                          shop.setQuantity(product.id, value)
                        }
                        onInvalid={() =>
                          shop.notify(
                            "Количество должно быть целым числом от 1 до 10.",
                          )
                        }
                      />
                      <strong className="cart-item__line-total">
                        {money(product.price * quantity)}
                      </strong>
                      <button
                        className="text-button"
                        type="button"
                        data-action="remove"
                        aria-label={`Удалить: ${product.title}`}
                        onClick={() => {
                          restoreFocus.current = true;
                          shop.removeFromCart(product.id);
                        }}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <aside className="cart-summary" aria-labelledby="cart-total-title">
            <p className="eyebrow">Проверим вместе</p>
            <h2 id="cart-total-title">Итого</h2>
            <Totals totals={shop.totals} />
            <PromoForm />
            <Link className="button cart-checkout" to="/order">
              К заявке ↗
            </Link>
            <p className="cart-summary__note">
              Доставка выбирается в заявке. Корзина и избранное сохраняются в
              этом браузере.
            </p>
          </aside>
        </div>
      )}
    </>
  );
}
