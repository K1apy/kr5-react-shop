import PageHeading from "../components/PageHeading";
import EmptyState from "../components/EmptyState";
export default function NotFoundPage() {
  return (
    <>
      <PageHeading
        eyebrow="404"
        title="Страница не найдена"
        breadcrumb="Неизвестная страница"
      >
        Такого раздела в магазине нет.
      </PageHeading>
      <EmptyState title="Вернёмся к знакомым вещам" to="/catalog">
        Проверьте адрес или откройте каталог: там собраны все товары.
      </EmptyState>
    </>
  );
}
