import { Link } from "react-router-dom";
import PageHeading from "../components/PageHeading";
export default function ContactsPage() {
  return (
    <>
      <PageHeading
        eyebrow="Остаёмся на связи"
        title="Поможем разобраться"
        breadcrumb="Контакты"
      >
        Материалы, уход или выбор вещи — начните с заявки.
      </PageHeading>
      <div className="contact-layout">
        <section className="contact-card">
          <p className="eyebrow">Напишите нам</p>
          <h2>Есть вопрос о товаре?</h2>
          <p>
            Выберите тему «Помощь с выбором» или «Вопрос об уходе» в форме
            заявки.
          </p>
          <Link className="button" to="/order?topic=question">
            Задать вопрос ↗
          </Link>
          <address className="contact-card__address">
            <span>Электронная почта макета</span>
            <a href="mailto:hello@green-shop.example">
              hello@green-shop.example
            </a>
            <span>Город учебного проекта</span>
            <strong>Москва</strong>
          </address>
          <p className="contact-card__note">
            Адрес с доменом .example вымышленный. Реального магазина и пункта
            выдачи нет.
          </p>
        </section>
        <section className="delivery-card">
          <p className="eyebrow">Условия в макете</p>
          <h2>Два способа получения</h2>
          {[
            [
              "01",
              "Самовывоз",
              "Условный пункт выдачи и время можно было бы уточнить после заявки.",
              "Бесплатно",
            ],
            [
              "02",
              "Доставка",
              "Фиксированная стоимость в учебном сценарии. Промокод действует только на товары.",
              "300 ₽",
            ],
          ].map(([id, title, text, price]) => (
            <article className="delivery-card__item" key={id}>
              <span className="delivery-card__icon" aria-hidden="true">
                {id}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
                <strong>{price}</strong>
              </div>
            </article>
          ))}
          <p className="delivery-card__note">
            Оплата, реальная отправка товаров и передача контактов на сервер не
            выполняются.
          </p>
        </section>
      </div>
      <section className="section faq">
        <div>
          <p className="eyebrow">Полезно знать</p>
          <h2>О заявке и уходе</h2>
        </div>
        <div className="faq__list">
          <details className="faq__item">
            <summary className="faq__question">
              Как выбрать подходящий материал?
            </summary>
            <p>
              Откройте описание товара: в нём есть состав, характеристики и
              рекомендации по уходу.
            </p>
          </details>
          <details className="faq__item">
            <summary className="faq__question">
              Где посмотреть сохранённые вещи?
            </summary>
            <p>
              <Link to="/favorites">В избранном</Link>. Корзина и избранное
              сохраняются в этом браузере.
            </p>
          </details>
          <details className="faq__item">
            <summary className="faq__question">
              Что произойдёт после заполнения формы?
            </summary>
            <p>
              Поля будут проверены, затем появится учебное подтверждение.
              Контакты не отправляются на сервер, сохранённый черновик
              очищается.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
