# 🛒 Dmart Products Search API

A **NestJS** backend for intelligent, fuzzy product search using **PostgreSQL trigram indexes**.

Built for high-performance search in e-commerce and inventory platforms.

---

## 🚀 Overview

This project enables **similarity-based search** using PostgreSQL’s powerful `pg_trgm` extension and **GIN indexes**. It includes:

- ✅ Python script to generate realistic mock product data  
- ✅ PostgreSQL setup via Docker with trigram-based indexing  
- ✅ Raw SQL search service using `pg_trgm` for lightning-fast queries  
- ✅ Fully typed NestJS app with ESLint & Prettier  
- ✅ Easy local development with Docker Compose

---

## 🧰 Project Setup

### 1. Generate Product Data (Python)

Run the provided script to generate sample products and export SQL:

```bash
python generate_products.py
```
This will create a file named `products.sql` with product insert statements.

---

### 2. Start PostgreSQL with Docker

Use Docker Compose to spin up PostgreSQL:

```bash
docker-compose up -d
```

---

### 3. Run the migrations with TypeORM

Run the migrations with the custom script to insert product data.

```bash
npx typeorm migration:run
```

---

### 4. Run the NestJS app

Run the NestJS app through the command line.


```bash
npx npm run start:dev
```

---

### 5. Query the search endpoint

Query the search endpoint to test the index-based search.

```bash
curl "http://localhost:3000/products/search?q=almond"
```

---

### Environment considerations

Must consider creating a .env file at the level of src folder with the following:

- DATABASE_HOST=localhost
- DATABASE_PORT=5432
- DATABASE_USER=postgres
- DATABASE_PASSWORD=postgres
- DATABASE_NAME=dmart_products
