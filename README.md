# Peach & Bloom — Интернет-магазин косметики (Вариант 1)

Одностраничное веб-приложение (SPA) интернет-магазина уходовой и декоративной косметики, выполненное в нежно-розовой и персиковой цветовой гамме. Приложение поддерживает живой поиск с защитой от гонки запросов, комбинированную фильтрацию по категориям и цене, корзину с автоматическим расчётом скидки и НДС, а также доступную форму оформления заказа.

## Технологический стек
- **React 19** (`useState`, `useEffect`, `useMemo`, `useCallback`, `createContext`, `useContext`)
- **Vite** + `@vitejs/plugin-react`
- **JavaScript (ES2023+)**
- **react-router-dom v6/v7** (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `Outlet`, `useParams`, `useNavigate`, `useLocation`)
- **CSS Modules (`*.module.css`)**, CSS Grid (`grid-template-areas`), Flexbox, CSS-переменные (`:root`)
- **oxlint** для статического анализа кода

## Карта маршрутов и функционал
- `/` — каталог косметики с живым поиском (`useDebounce` 300 мс + `AbortController`), фильтрами по категории, диапазону цен («от/до») и наличию.
- `/product/:id` — детальная карточка товара (`useParams`), возврат с сохранением контекста (`useNavigate`, `useLocation`) и добавление в корзину.
- `/cart` — корзина покупок (CRUD-операции, сохранение в `localStorage`, расчёт подытога, скидки 10% от 3 000 ₽ и НДС 20% в `useMemo`).
- `/checkout` — управляемая форма оформления заказа (`noValidate`, валидация на `onBlur`/`onSubmit`, мягкий лимит комментария 200 символов со счётчиком, атрибуты `a11y`).
- `*` — страница 404 (`NotFoundPage`) со ссылкой возврата в каталог.

## Структура проекта
- `src/api/` — асинхронный клиент каталога косметики с поддержкой `AbortSignal`.
- `src/components/` — переиспользуемые UI-компоненты (`Layout`, `FilterBar`, `ProductCard`, `StatusView`).
- `src/context/` — провайдер глобального состояния корзины (`CartProvider`) с синхронизацией в `localStorage`.
- `src/hooks/` — кастомные хуки (`useDebounce`, `useCart`).
- `src/pages/` — компоненты страниц маршрутизации (`HomePage`, `ProductPage`, `CartPage`, `CheckoutPage`, `NotFoundPage`).
- `src/utils/` — чистые функции валидации (`validators.js`), финансовых расчётов (`calculations.js`) и форматирования (`formatters.js`).
- `src/styles/` — глобальные CSS-переменные палитры и базовый сброс стилей (`variables.css`).

## Инструкция по запуску
1. Клонируйте репозиторий и перейдите в папку проекта:
   ```bash
   git clone https://github.com/dreada11/web-dev-lab10.git
   cd web-dev-lab10
   ```
2. Установите зависимости:
   ```bash
   npm install
   ```
3. При необходимости скопируйте `.env.example` в `.env`:
   ```bash
   cp .env.example .env
   ```
4. Запустите проект в режиме разработки:
   ```bash
   npm run dev
   ```
5. Проверка линтером и production-сборка:
   ```bash
   npm run lint
   npm run build
   ```

## Источник данных и сброс `localStorage`
- Каталог использует публичный REST API **DummyJSON** (`https://dummyjson.com` и `skin-care`) с поддержкой отмены запросов через `AbortController` и встроенным резервным `mock-API` при отсутствии соединения.
- Данные корзины сохраняются в `localStorage` под ключом `peach_bloom_cart_v1`. Для сброса данных достаточно нажать кнопку «Очистить корзину» на странице `/cart` или удалить ключ в DevTools (`Application -> Local Storage`).
