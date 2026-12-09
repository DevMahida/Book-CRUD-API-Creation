# Book CRUD API

A backend REST API built with **Node.js**, **Express.js**, and **Mongoose** for managing book records in a local **MongoDB** database.

Currently implemented features:
- Connect to a local MongoDB database (`book`)
- Create a new book record
- Retrieve all book records

---

## Tech Stack

- **Runtime:** Node.js (CommonJS)
- **Framework:** Express (`^5.3.0`)
- **Database & ODM:** MongoDB (local server) + Mongoose (`^9.13.3`)
- **Middleware:** `express.json()`, `body-parser` (`^2.4.0`, `urlencoded`)
- **Database GUI:** MongoDB Compass
- **API Testing:** Postman

---

## Folder Structure

```text
Book-CRUD-API/
├── src/
│   ├── config/
│   │   └── db.config.js               # MongoDB connection setup (mongodb://localhost:27017/book)
│   ├── controllers/
│   │   └── book/
│   │       └── book.controller.js     # Request handlers for creating and retrieving books
│   ├── models/
│   │   └── book/
│   │       └── book.model.js          # Mongoose schema & model ('books')
│   ├── routes/
│   │   ├── book/
│   │   │   └── book.route.js          # Book endpoints (/create-book, /retrieve-books)
│   │   └── route.js                   # Main API router (mounts /book)
│   ├── utils/
│   │   └── response.service.js        # Helper for error/rejection JSON responses
│   └── app.js                         # Express app configuration, middleware, and routes
├── .gitignore                         # Ignored files and folders (e.g., node_modules/)
├── package.json                       # Project metadata and dependencies
├── package-lock.json                  # Locked dependency versions
├── README.md                          # Project documentation
└── server.js                          # Entry point (starts server on port 3000)
```

---

## Prerequisites

Before running this project, make sure you have the following installed on your local machine:
1. **Node.js & npm**
2. **MongoDB Community Server** running locally on port `27017`
3. **MongoDB Compass** (to inspect the `book` database and `books` collection)
4. **Postman** (to test the API endpoints)

---

## Setup & Running Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start your local MongoDB server** and open **MongoDB Compass**:
   - Connect MongoDB Compass to:
     ```text
     mongodb://localhost:27017
     ```
   - The application connects to `mongodb://localhost:27017/book` and stores records in the `books` collection.

3. **Start the Express server:**
   ```bash
   node server.js
   ```
   When running successfully, the terminal logs:
   ```text
   Server is ruuning on 3000
   DB Connected!
   ```

---

## API Endpoints (Testing with Postman)

Base URL: `http://localhost:3000`

### 1. Health / Welcome Check
- **Method:** `GET`
- **URL:** `http://localhost:3000/`
- **Response (`200 OK`):**
  ```json
  {
    "messgae": "Welcome to Express Server"
  }
  ```

### 2. Create a Book
- **Method:** `POST`
- **URL:** `http://localhost:3000/api/book/create-book`
- **Headers:** `Content-Type: application/json` (or `application/x-www-form-urlencoded`)
- **Body (raw JSON):**
  ```json
  {
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "qty": 5,
    "desc": "A Handbook of Agile Software Craftsmanship"
  }
  ```
  - `title` (`String`)
  - `author` (`String`)
  - `qty` (`Number`)
  - `desc` (`String`, optional)
- **Success Response (`201 Created`):**
  ```json
  {
    "message": "Book added",
    "status": true,
    "data": {
      "_id": "...",
      "title": "Clean Code",
      "author": "Robert C. Martin",
      "qty": 5,
      "desc": "A Handbook of Agile Software Craftsmanship",
      "__v": 0
    }
  }
  ```
- **Validation Error (`400 Bad Request`):** Returned when `title`, `author`, or `qty` is an empty string (`""`).

### 3. Retrieve All Books
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/book/retrieve-books`
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Data Retrieved",
    "status": true,
    "data": []
  }
  ```

---

## License

ISC — Dev Mahida
