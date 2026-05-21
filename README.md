# Customer CRUD App

Basic internship assignment project using:

- Spring Boot backend
- H2 SQL database
- Angular frontend

Optional MongoDB, RabbitMQ, Redis, and caching are not included because the assignment marks them optional.

## Project Structure

```text
crud-app/
  backend/    Spring Boot REST API
  frontend/   Angular UI
```

## Backend

The backend runs on `http://localhost:8080`.

### API Endpoints

| Method | URL | Description |
| --- | --- | --- |
| GET | `/api/customers` | Get all customers |
| GET | `/api/customers/{id}` | Get one customer |
| POST | `/api/customers` | Create customer |
| PUT | `/api/customers/{id}` | Update customer |
| DELETE | `/api/customers/{id}` | Delete customer |

### Customer JSON

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "address": "New Delhi"
}
```

### Run Backend

```bash
cd backend
mvn spring-boot:run
```

The app uses a file-based H2 database at `backend/data/customerdb`.

H2 console:

```text
http://localhost:8080/h2-console
```

Use these values:

```text
JDBC URL: jdbc:h2:file:./data/customerdb
User Name: sa
Password:
```

## Frontend

The frontend runs on `http://localhost:4200`.

### Run Frontend

```bash
cd frontend
npm install
npm start
```

Start the backend first, then start the Angular frontend.

## What It Does

- Create customer
- View all customers
- Update customer
- Delete customer
- Store customer data in SQL database
- Use Angular UI to call Spring Boot APIs
