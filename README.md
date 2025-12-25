# Food Delivery / Gastropub

Full-stack JS проект: Express + Sequelize (PostgreSQL) и React/Vite SPA. Функционал: меню, заказы с онлайн-оплатой (симуляция), бронирование столов, мастер-классы, админка с управлением блюдами/столами/ролями.

## Стек
- Backend: Node.js, Express, Sequelize, PostgreSQL, JWT, Celebrate/Joi, Swagger UI, Prometheus /metrics.
- Frontend: React 18, Vite, fetch API, простые контексты для auth/cart.
- Инфра: dotenv, helmet, rate-limit, winston + morgan.

## Запуск локально
1. Установить зависимости:
   `ash
   npm install
   cd frontend && npm install && cd ..
   `
2. Поднять Postgres локально: создать БД gastropub и пользователя/пароль (по умолчанию postgres/postgres) или проставить свои значения в .env. По умолчанию: DB_HOST=localhost, DB_PORT=5432, DB_USER=postgres, DB_PASSWORD=postgres, DB_DATABASE=gastropub.
3. Создать .env (пример ниже) в корне.
4. Старт backend:
   `ash
   npm start
   `
5. Старт frontend (dev):
   `ash
   cd frontend
   npm run dev
   `
6. Открыть фронт: http://localhost:5173 (или бандл из backend /frontend/dist если собрать 
pm run build).

## Env пример (.env)
`
PORT=5000
JWT_SECRET=dev-secret-change
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_DATABASE=gastropub
`

## API
- Swagger UI: /api/docs
- Health: /api/health
- Auth: /api/auth/register, /api/auth/login, /api/auth/me
- Menu CRUD: /api/menu
- Orders: /api/orders (+ /api/orders/:id/status для менеджера/админа)
- Tables CRUD/availability: /api/tables, /api/tables/availability
- Table bookings: /api/bookings/tables (+ статус/отмена)
- Masterclasses: /api/masterclasses (+ /api/masterclasses/:id/bookings)
- Users (admin): /api/users, /api/users/:id/role
- Metrics: /metrics

Авторизация: Bearer JWT. По умолчанию при первом запуске создаётся dmin/admin123.

## Сиды
При старте добавляются админ, несколько блюд, столы и мастер-классы (см. src/db/sequelize.js).

## Postman
Готовая коллекция: postman/food-delivery.postman_collection.json (env-переменные: baseUrl, token, id-шки сущностей). Логин/регистрация проставляют токен в переменные.

## Структура бэкенда
- server.js — bootstrap
- src/app.js — приложение/роуты/статика
- src/config — логгер, swagger
- src/db — sequelize инстанс, сиды, ensureSchemaColumns
- src/models — модели + ассоциации
- src/middleware — auth, errors
- src/controllers — бизнес-логика
- src/routes — роутеры по доменам
- src/metrics.js — Prometheus

## Схема БД
См. shema.sql (users, menu_items, orders/order_items, restaurant_tables, table_bookings, masterclasses/masterclass_bookings, payment_logs).

## Фронтенд
- Vite/React: rontend/src
- Контексты: contexts.js (auth/cart)
- Страницы: Home, Menu, Orders, Bookings, Checkout, Admin
- Компоненты UI: Skeleton/EmptyState/ErrorNote/StatusDot, Layout/Header/Toast

## Полезные команды
- Backend dev: 
pm run dev
- Frontend dev: cd frontend && npm run dev
- Frontend build: cd frontend && npm run build

## TODO идеи
- Автотесты (Jest/Supertest)
- Миграции (sequelize-cli/umzug) вместо sync({ alter: true })
- Swagger аннотации из кода
- Refresh-токены и logout
- PWA/офлайн кэш меню
