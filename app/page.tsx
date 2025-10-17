import { Welcome } from '../components/Welcome/Welcome';
import { ColorSchemeToggle } from '../components/ColorSchemeToggle/ColorSchemeToggle';
import MainPage from '@/components/Main/Main';

export default function HomePage() {
  return (
    <>
      <head>
        <title>Парфюметрика – Духи | Отзывы | Каталог парфюмерии</title>
  <meta
          name="description"
          content="Добро пожаловать на Парфюметрику — отзывы на парфюмерию от покупателей, каталог 150 000+ духов, подробные обзоры, подборки похожих ароматов и рейтинги брендов. Исследуйте каталог, изучайте отзывы и выбирайте свой идеальный аромат."
        />
        <meta
          name="keywords"
          content="Парфюм, Аромат, Обзоры, Описание парфюма, Популярные парфюмы"
        />
      </head>
      <MainPage />
    </>
  );
}
