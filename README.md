# SportLife Fitness Club Website

Современный веб-сайт для фитнес-клуба SportLife с полным frontend и backend функционалом.

## Структура проекта

```
fitness-club-site/
├── index.html                 # Главная страница
├── pages/                     # Дополнительные страницы
│   ├── about.html            # О компании
│   ├── services.html         # Услуги
│   ├── memberships.html      # Абонементы
│   ├── branches.html         # Филиалы
│   ├── blog.html             # Блог
│   └── contacts.html         # Контакты
├── assets/                    # Статические файлы
│   ├── css/
│   │   └── styles.css        # Основные стили
│   ├── js/
│   │   ├── main.js          # Основной JavaScript
│   │   ├── services.js      # Функционал услуг
│   │   ├── blog.js          # Функционал блога
│   │   └── contacts.js      # Функционал контактов
│   └── images/               # Изображения (заглушки)
├── backend/                   # Backend на Node.js
│   ├── server.js            # Express сервер
│   └── database.sql         # Схема базы данных
├── package.json              # Зависимости Node.js
└── README.md                # Этот файл
```

## Возможности

### Frontend

- Адаптивный дизайн (desktop, tablet, mobile)
- Современный UI с градиентами и анимациями
- Навигация с бургер-меню на мобильных
- Фильтрация услуг и статей блога
- Форма обратной связи с валидацией
- Слайдер на главной странице
- SEO-оптимизация

### Backend

- REST API на Express.js
- MySQL база данных
- Аутентификация пользователей
- Система бронирования занятий
- Управление контентом (блог, услуги, филиалы)

## Установка и запуск

### Предварительные требования

- Node.js (версия 14+)
- MySQL
- npm или yarn

### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd fitness-club-site
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Настройка базы данных

```bash
# Создайте базу данных MySQL
mysql -u root -p
CREATE DATABASE fitness_club;

# Импортируйте схему
npm run setup-db
```

### 4. Настройка переменных окружения

Создайте файл `.env` в корне проекта:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=fitness_club
PORT=3001
```

### 5. Запуск сервера

```bash
# Режим разработки
npm run dev

# Продакшн режим
npm start
```

Сервер будет запущен на `http://localhost:3001`

## API Endpoints

### Публичные endpoints

- `GET /api/memberships` - Получить все абонементы
- `GET /api/services` - Получить все услуги
- `GET /api/branches` - Получить все филиалы
- `GET /api/blog` - Получить все статьи блога
- `POST /api/contact` - Отправить контактную форму

### Аутентификация

- `POST /api/register` - Регистрация пользователя
- `POST /api/login` - Вход пользователя

### Защищенные endpoints (требуют аутентификации)

- `POST /api/bookings` - Создать бронирование
- `GET /api/user/:userId/bookings` - Получить бронирования пользователя

## Структура базы данных

### Основные таблицы

- `users` - Пользователи
- `memberships` - Абонементы
- `services` - Услуги
- `branches` - Филиалы
- `blog_posts` - Статьи блога
- `bookings` - Бронирования
- `contact_submissions` - Заявки из контактной формы

## Развертывание

### Локально

1. Следуйте инструкциям по установке выше
2. Откройте `http://localhost:3001` в браузере

### На сервере

Рекомендуемые платформы:

- **Frontend**: Vercel, Netlify
- **Backend**: Heroku, AWS Lambda, DigitalOcean
- **База данных**: AWS RDS, PlanetScale, Railway

### Docker (опционально)

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3001
CMD ["npm", "start"]
```

## Разработка

### Добавление новых страниц

1. Создайте HTML файл в папке `pages/`
2. Добавьте соответствующие стили в `assets/css/styles.css`
3. Добавьте JavaScript логику в соответствующий файл в `assets/js/`
4. Обновите навигацию в `index.html` и других страницах

### Добавление новых API endpoints

1. Добавьте маршрут в `backend/server.js`
2. Обновите схему базы данных в `backend/database.sql` если необходимо
3. Протестируйте endpoint с помощью Postman или curl

## SEO и производительность

- Чистые URL без параметров
- Мета-теги для каждой страницы
- Оптимизированные изображения
- Lazy loading для изображений
- Минификация CSS/JS
- Кросс-браузерная совместимость

## Безопасность

- Валидация входных данных
- Защита от SQL-инъекций
- CORS настройки
- Безопасное хранение паролей (рекомендуется добавить bcrypt)
- SSL сертификат для продакшена

## Поддержка

Для вопросов и предложений:

- Email: support@sportlife.ru
- Телефон: +7 (495) 123-45-67

## Лицензия

MIT License - см. файл LICENSE для деталей.
