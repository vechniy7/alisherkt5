# AlisherLastKt-5

Контрольная работа. Сайт интернет-магазина **Exclusive**.

Сделано на Vue 3 + Pinia + Vue Router. Бэкенд на Node.js (Express) + MongoDB.

## Что есть на сайте

- Главная страница с товарами
- Регистрация (`/signup`)
- Вход (`/login`)
- После входа в шапке появляются иконки корзины и избранного, вместо Sign Up — Log Out

## Как запустить

Сначала должен быть запущен **MongoDB** (локально на порту 27017).

### Бэкенд

```sh
cd server
npm install
npm start
```

Сервер работает на `http://localhost:5000`

### Фронт

Открыть новый терминал:

```sh
npm install
npm run dev
```

Сайт откроется на `http://localhost:5173`
