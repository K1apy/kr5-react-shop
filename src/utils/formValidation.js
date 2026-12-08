export const TOPICS = {
  order: "Товары из корзины",
  question: "Помощь с выбором",
  care: "Вопрос об уходе",
};
export function validateOrder(values, { cartCount, productsReady }) {
  const errors = {};
  if (values.name.trim().length < 2 || values.name.trim().length > 80)
    errors.name = "Введите имя: от 2 до 80 символов.";
  if (
    values.email.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  )
    errors.email = "Укажите почту вида name@example.com.";
  const phone = values.phone.trim();
  if (
    phone.length > 30 ||
    !/^(?:\+7|7|8)[\d\s()-]+$/.test(phone) ||
    !/^[78]\d{10}$/.test(phone.replace(/\D/g, ""))
  )
    errors.phone = "Нужно 11 цифр с 7 или 8, например +7 (900) 123-45-67.";
  if (!Object.hasOwn(TOPICS, values.topic))
    errors.topic = "Выберите тему заявки.";
  if (values.comment.length > 1000)
    errors.comment = "Комментарий должен быть не длиннее 1000 символов.";
  if (!values.agreement)
    errors.agreement = "Подтвердите согласие на учебную проверку данных.";
  if (values.topic === "order" && !productsReady)
    errors.cart = "Дождитесь загрузки каталога или повторите её после ошибки.";
  else if (values.topic === "order" && cartCount === 0)
    errors.cart = "Добавьте товар в корзину или выберите другую тему заявки.";
  return errors;
}
