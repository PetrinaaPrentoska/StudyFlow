# StudyFlow

StudyFlow е веб-апликација наменета за студенти, која овозможува организирање на академските обврски на едно место.

## Функционалности

- Регистрација и најава на корисници.
- Автентикација преку JWT.
- Управување со предмети (CRUD).
- Управување со задачи и рокови (CRUD).
- Управување со материјали за учење (CRUD).
- Пребарување на предмети, задачи и материјали.
- Статистика за академскиот напредок.
- Коментари на задачи.
- Администраторски панел и управување со корисници.
- Пребарување книги преку Open Library API.

## Технологии

### Frontend

- React
- Vite
- React Router
- Axios
- Chart.js

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Swagger

### Развојна околина

- Docker
- Docker Compose

## Структура на проектот

    StudyFlow/
    ├── backend/
    │   ├── src/
    │   │   ├── config/
    │   │   ├── controllers/
    │   │   ├── middleware/
    │   │   ├── models/
    │   │   ├── routes/
    │   │   └── services/
    │   ├── .env
    │   ├── package.json
    │   └── server.js
    │
    ├── frontend/
    │   ├── src/
    │   │   ├── components/
    │   │   ├── context/
    │   │   ├── pages/
    │   │   ├── services/
    │   │   ├── styles/
    │   │   └── utils/
    │   └── package.json
    │
    ├── part1/
    ├── documentation/
    ├── docker-compose.yml
    └── README.md

## Потребни алатки

За локално стартување се потребни:

- Node.js и npm
- Docker Desktop
- MongoDB преку Docker

## Инсталација и стартување

### 1. Клонирање на проектот

    git clone <repository-url>

    ### Конфигурација на Backend

Во папката `backend` креирај `.env` датотека според примерот во `.env.example`.

Постави ги соодветните вредности за MongoDB URI и JWT Secret.

### 2. Стартување на MongoDB

Од главната папка на проектот изврши:

    docker compose up -d

### 3. Стартување на Backend

Отвори терминал:

    cd backend
    npm install
    npm run dev

Backend серверот ќе биде достапен на:

    http://localhost:5000

### 4. Стартување на Frontend

Отвори втор терминал:

    cd frontend
    npm install
    npm run dev

Frontend апликацијата ќе биде достапна на адресата што ќе ја прикаже Vite, вообичаено:

    http://localhost:5173

## API документација

Swagger документацијата е достапна на:

    http://localhost:5000/api/docs

OpenAPI JSON документацијата:

    http://localhost:5000/api/swagger.json

## База на податоци

Апликацијата користи MongoDB со следните колекции:

- Users
- Subjects
- Tasks
- Materials
- Comments

## Надворешен API

За пребарување книги се користи Open Library API:

    https://openlibrary.org/search.json

## Автор

StudyFlow – Student Study Organizer
