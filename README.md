# User API

Тестовое задание на позицию Backend-разработчика:
REST API для получения информации о пользователях из базы данных.

## Описание

API предоставляет возможность получения данных пользователей по различным критериям. Реализован на стеке TypeScript + NestJS с использованием Prisma ORM и PostgreSQL.

## Технологии

- **Backend**: TypeScript, NestJS
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Containerization**: Docker, Docker Compose

## Структура данных пользователя

```typescript
{
  id: number;              // Уникальный ID
  login: string;           // Логин
  fullName: string;        // ФИО
  gender: string;          // Пол
  age: number;             // Возраст
  phone: string;           // Телефон
  email: string;           // E-mail
  avatar: string;          // Аватар (URL)
  registrationDate: Date;  // Дата регистрации
  isActive: boolean;       // Статус активности
}
```

## Запуск приложения

### Требования

- Docker
- Docker Compose

### Быстрый старт

```bash
# Клонирование репозитория
git clone <repository-url>
cd user-api

# Запуск приложения с базой данных
docker-compose up -d

# Приложение будет доступно по адресу: http://localhost:3000
```

### Остановка приложения

```bash
docker-compose down
```

## API Эндпоинты

### Получить всех пользователей
```http
GET http://localhost:3000/users
```

Пример ответа
```json
[
    {
        "id": 1,
        "login": "john_doe",
        "fullName": "John Doe",
        "gender": "male",
        "age": 30,
        "phone": "+1234567890",
        "email": "john@example.com",
        "avatar": "https://example.com/avatar1.jpg",
        "registrationDate": "2023-01-15T00:00:00.000Z",
        "isActive": true
    }
]
```

### Получить пользователя по ID
```http
GET http://localhost:3000/users/{id}
```
Параметры:
- `id` (number) - уникальный идентификатор пользователя

Пример ответа:
```json
{
    "id": 1,
    "login": "john_doe",
    "fullName": "John Doe",
    "gender": "male",
    "age": 30,
    "phone": "+1234567890",
    "email": "john@example.com",
    "avatar": "https://example.com/avatar1.jpg",
    "registrationDate": "2023-01-15T00:00:00.000Z",
    "isActive": true
}
```

### Получить пользователя по логину
```http
GET http://localhost:3000/users/search?login={login}
```
Параметры:
- `login` (string) - логин пользователя

Пример ответа:
```json
{
    "id": 1,
    "login": "john_doe",
    "fullName": "John Doe",
    "gender": "male",
    "age": 30,
    "phone": "+1234567890",
    "email": "john@example.com",
    "avatar": "https://example.com/avatar1.jpg",
    "registrationDate": "2023-01-15T00:00:00.000Z",
    "isActive": true
}
```

## Структура проекта

```
user-api/
├── docker-compose.yml      # Конфигурация Docker Compose
├── Dockerfile             # Конфигурация Docker образа
├── prisma/                # Конфигурация Prisma
│   ├── schema.prisma      # Схема базы данных
│   └── seed.ts           # Начальные данные
├── src/                   # Исходный код приложения
│   ├── app.module.ts     # Корневой модуль
│   ├── main.ts           # Точка входа
│   └── user/             # Модуль пользователей
│       ├── user.controller.ts
│       ├── user.service.ts
│       └── user.module.ts
└── package.json          # Зависимости проекта
```

## Разработка

### Локальный запуск (без Docker)

1. Установите зависимости:
```bash
npm install
```

2. Создайте файл `.env` с конфигурацией базы данных:
```env
DATABASE_URL="postgresql://useradmin:userpass@localhost:5432/userdb?schema=public"
```

3. Запустите миграции и сиды:
```bash
npx prisma migrate dev
npx prisma db seed
```

4. Запустите приложение:
```bash
npm run start
```

### Команды разработки

```bash
# Запуск в режиме разработки
npm run start:dev

# Запуск в режиме production
npm run start:prod

# Генерация клиента Prisma
npx prisma generate

# Создание новой миграции
npx prisma migrate dev --name migration_name

# Просмотр схемы базы данных
npx prisma studio
```

## Валидация

API включает встроенную валидацию:
- ID должен быть положительным числом
- Логин не может быть пустым
- Все ошибки возвращаются в формате JSON с кодом состояния HTTP

Пример ошибки:
```json
{
  "statusCode": 400,
  "timestamp": "2024-01-15T10:30:00.000Z",
  "message": "ID must be a positive number"
}
```