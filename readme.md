# Cara Menjalankan Auth Service & Schedule Service

Dokumentasi ini **HANYA berisi cara menjalankan service** menggunakan **Docker** dan **NPM**.

---

## 🚀 Menjalankan dengan Docker (Disarankan)

### 1️⃣ Pastikan Prasyarat

* Docker
* Docker Compose

Cek:

```bash
docker -v
docker compose version
```

---

### 2️⃣ Masuk ke Folder Service

#### Auth Service

```bash
cd auth-service
```

#### Schedule Service

```bash
cd schedule-service
```

---

### 3️⃣ Jalankan Service

```bash
docker compose up --build
```

Tunggu sampai log:

```
Nest application successfully started
```

---

### 4️⃣ Akses Service

* Auth Service → [http://localhost:3001/graphql](http://localhost:3001/graphql)
* Schedule Service → [http://localhost:3002/graphql](http://localhost:3002/graphql)

---

### 5️⃣ Stop Service

```bash
docker compose down
```

---

## 🧪 Menjalankan dengan NPM (Local Development)

### 1️⃣ Masuk ke Folder Service

```bash
cd auth-service
# atau
cd schedule-service
```

---

### 2️⃣ Install Dependency

```bash
npm install
```

---

### 3️⃣ Setup Environment

Pastikan file `.env` ada dan database PostgreSQL lokal berjalan.

---

### 4️⃣ Jalankan Migration (Prisma)

```bash
npx prisma migrate dev
npx prisma generate
```

---

### 5️⃣ Jalankan Service

```bash
npm run start:dev
```

##
Memasang port sesuai credentials di lokal

---

### 6️⃣ Akses GraphQL

* Auth Service → [http://localhost:3001/graphql](http://localhost:3001/graphql)
* Schedule Service → [http://localhost:3002/graphql](http://localhost:3002/graphql)

---

## 🔐 Authentication (Jika Dibutuhkan)

Tambahkan header di GraphQL Playground:


```json
{
  "Authorization": "Bearer <JWT_TOKEN>"
}
```

---

## Mutation GraphQL
* Auth Service: Contoh Mutation ada di ./src/graphql/.auth-mutation.graphql
* Schedule Service Contoh Mutation ada di ./src/graphql/.schedule-mutation.graphql


## ✅ Selesai

Service siap digunakan 🚀
