# Product CRUD API

A RESTful API built with Node.js and Express.js that performs CRUD operations on products using in-memory storage.

## Technologies
- Node.js
- Express.js
- JavaScript

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/product-crud-api.git
```

Navigate into the project:

```bash
cd product-crud-api
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /products | Create product |
| GET | /products | Get all products |
| GET | /products/:id | Get product by ID |
| PUT | /products/:id | Update product |
| DELETE | /products/:id | Delete product |

## Storage

This project uses an in-memory JavaScript array.
Data is lost whenever the server restarts.

## License

MIT