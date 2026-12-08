import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useShop } from "../hooks/useShop";
import { asset } from "../utils/productUtils";
import ProductList from "../components/ProductList";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

export default function HomePage() {
  const { products, status, error, reloadProducts } = useShop();
  useEffect(() => {
    document.title = "Вещи на каждый день — Зелёный магазин";
  }, []);
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__content">
          <p className="eyebrow">
            <span className="status-dot" /> Простые привычки, хороший выбор
          </p>
          <h1 className="hero__title" id="hero-title">
            Хорошие вещи.
            <br />
            На каждый <em>день.</em>
          </h1>
          <p className="hero__text">
            Любимая бутылка для воды, сумка для покупок, зелень на подоконнике.
            Вещи, которыми хочется пользоваться снова.
          </p>
          <div className="hero__actions">
            <Link className="button" to="/catalog">
              Смотреть каталог <span aria-hidden="true">↗</span>
            </Link>
            <button
              className="text-button"
              type="button"
              onClick={() =>
                document.getElementById("advantages")?.scrollIntoView()
              }
            >
              Знакомство с магазином ↓
            </button>
          </div>
          <p className="hero__note">Для дома, города и небольших путешествий</p>
        </div>
        <div className="hero__visual">
          <span className="hero__circle" aria-hidden="true" />
          <p className="hero__stamp">
            МНОГОРАЗОВОЕ
            <br />
            <span>значит, надолго</span>
          </p>
          <img
            className="hero__bag"
            src={asset("images/bag.svg")}
            alt="Хлопковый шоппер с рисунком растения"
            width="600"
            height="500"
          />
          <img
            className="hero__bottle"
            src={asset("images/bottle.svg")}
            alt="Стальная бутылка зелёного цвета"
            width="600"
            height="500"
          />
          <Link className="hero__product" to="/catalog/1">
            <span>
              Знакомьтесь, бутылка «Лес»<strong>500 мл · многоразовая</strong>
            </span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <section
        className="advantages"
        id="advantages"
        aria-labelledby="advantages-title"
      >
        <h2 className="visually-hidden" id="advantages-title">
          Почему стоит заглянуть в каталог
        </h2>
        {[
          [
            "01",
            "Для обычной жизни",
            "Без сложных инструкций и лишних деталей.",
          ],
          ["02", "Понятные материалы", "Состав и уход в описании каждой вещи."],
          ["03", "Выбирать удобно", "Каталог, избранное и корзина рядом."],
        ].map(([number, title, text]) => (
          <article className="advantages__item" key={number}>
            <span className="advantages__number">{number}</span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="section" aria-labelledby="popular-title">
        <div className="section__heading">
          <div>
            <p className="eyebrow">Небольшая подборка</p>
            <h2 id="popular-title">Пригодятся каждый день</h2>
          </div>
          <Link className="text-link" to="/catalog">
            Весь каталог ↗
          </Link>
        </div>
        {status === "loading" && <LoadingState cards />}
        {status === "error" && (
          <ErrorState message={error} onRetry={reloadProducts} />
        )}
        {status === "ready" &&
          (products.length ? (
            <ProductList
              products={products.filter((product) => product.featured)}
            />
          ) : (
            <EmptyState
              title="Подборка пока пуста"
              action={reloadProducts}
              actionText="Обновить каталог"
            >
              Товары появятся после обновления данных.
            </EmptyState>
          ))}
      </section>
      <aside className="editorial">
        <div>
          <p className="eyebrow">О нашем подходе</p>
          <h2>
            Начать можно
            <br />с одной вещи.
          </h2>
        </div>
        <div>
          <p>
            Не обязательно менять всё сразу. Можно брать воду из дома,
            складывать покупки в свою сумку или вырастить первый базилик на
            окне.
          </p>
          <p>
            В каталоге десять простых вещей. Сохраните понравившееся в
            избранное, посмотрите характеристики и соберите свою подборку.
          </p>
          <Link className="text-link" to="/favorites">
            Посмотреть избранное ↗
          </Link>
        </div>
      </aside>
      <section className="section faq">
        <div>
          <p className="eyebrow">Перед выбором</p>
          <h2>Есть вопрос?</h2>
          <Link className="text-link" to="/contacts">
            Загляните в контакты ↗
          </Link>
        </div>
        <div className="faq__list">
          <details className="faq__item">
            <summary className="faq__question">Как оформить заявку?</summary>
            <p>
              Добавьте вещи в корзину, проверьте сумму и перейдите к заявке.
              После проверки полей появится учебное подтверждение. Реальная
              покупка не выполняется.
            </p>
          </details>
          <details className="faq__item">
            <summary className="faq__question">
              Где посмотреть материалы и размеры?
            </summary>
            <p>
              Откройте «Подробнее» у товара. На его странице есть характеристики
              и рекомендации по уходу.
            </p>
          </details>
          <details className="faq__item">
            <summary className="faq__question">
              Сохранятся ли выбранные вещи?
            </summary>
            <p>
              Корзина, избранное и промокод сохраняются в этом браузере.
              Черновик заявки сохраняется только при включении соответствующего
              флажка.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
