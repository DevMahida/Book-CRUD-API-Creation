# Book Management System

A backend REST API built with **Node.js**, **Express.js**, and **Mongoose** for performing full CRUD (Create, Read, Update, Delete) operations on book records in a local **MongoDB** database.

Implemented features:
- Connect to a local MongoDB database (`learn-backend`)
- Create a book entry
- Retrieve all book entries
- Retrieve a single book entry by ID
- Update a book entry (full document replacement)
- Update a book's quantity (`qty`)
- Delete a book entry by ID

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
│   │   └── db.config.js               # MongoDB connection setup (mongodb://localhost:27017/learn-backend)
│   ├── controllers/
│   │   └── book/
│   │       └── book.controller.js     # Request handlers for create, retrieve, update, and delete
│   ├── models/
│   │   └── book/
│   │       └── book.model.js          # Mongoose schema & model ('books')
│   ├── routes/
│   │   ├── book/
│   │   │   └── book.route.js          # Book endpoints (/create-book, /retrieve-books, /retrieve-book/:id, /update-book-data, /update-book-qty, /delete-book/:id)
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
3. **MongoDB Compass** (to inspect the `learn-backend` database and `books` collection)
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
   - The application connects to `mongodb://localhost:27017/learn-backend` and stores records in the `books` collection.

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
  - `title` (`String`, required)
  - `author` (`String`, required)
  - `qty` (`Number`, required)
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

### 4. Retrieve a Single Book
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/book/retrieve-book/:id`
- **Path Parameter:** `id` (MongoDB `_id` of the book)
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Single Book Data Retrieved",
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

### 5. Update a Book
- **Method:** `PUT`
- **URL:** `http://localhost:3000/api/book/update-book-data?id=<book_id>`
- **Query Parameter:** `id` (MongoDB `_id` of the book)
- **Headers:** `Content-Type: application/json` (or `application/x-www-form-urlencoded`)
- **Body (raw JSON):**
  > Uses `findOneAndReplace` with `returnDocument: 'after'` and `runValidators: true`, so the entire book object must be sent rather than only a single field.
  ```json
  {
    "title": "Clean Code (2nd Edition)",
    "author": "Robert C. Martin",
    "qty": 10,
    "desc": "Updated description"
  }
  ```
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Book data updated",
    "status": true,
    "data": {
      "_id": "...",
      "title": "Clean Code (2nd Edition)",
      "author": "Robert C. Martin",
      "qty": 10,
      "desc": "Updated description",
      "__v": 0
    }
  }
  ```
- **Not Found (`404 Not Found`):**
  ```json
  {
    "message": "Book not found or has been deleted",
    "status": false,
    "data": null
  }
  ```

### 6. Update Book Quantity
- **Method:** `PATCH`
- **URL:** `http://localhost:3000/api/book/update-book-qty?id=<book_id>`
- **Query Parameter:** `id` (MongoDB `_id` of the book)
- **Headers:** `Content-Type: application/json` (or `application/x-www-form-urlencoded`)
- **Body (raw JSON):**
  ```json
  {
    "qty": 15
  }
  ```
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Book Qty updated",
    "status": true,
    "data": {
      "_id": "...",
      "title": "Clean Code (2nd Edition)",
      "author": "Robert C. Martin",
      "qty": 15,
      "desc": "Updated description",
      "__v": 0
    }
  }
  ```
- **Validation Error (`400 Bad Request`):** Returned when `qty` is `undefined` or `<= 0` (`"Qty required"`).
- **Not Found (`404 Not Found`):**
  ```json
  {
    "message": "Book not found or has been deleted",
    "status": false,
    "data": null
  }
  ```

### 7. Delete a Book
- **Method:** `DELETE`
- **URL:** `http://localhost:3000/api/book/delete-book/:id`
- **Path Parameter:** `id` (MongoDB `_id` of the book)
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Book data deleted!",
    "status": true,
    "data": {
      "_id": "...",
      "title": "Clean Code (2nd Edition)",
      "author": "Robert C. Martin",
      "qty": 10,
      "desc": "Updated description",
      "__v": 0
    }
  }
  ```
- **Not Found (`404 Not Found`):**
  ```json
  {
    "message": "Invalid ID or Record is already been deleted!",
    "status": false,
    "data": null
  }
  ```

---

## Video Explanation

> *[Video Explaination](https://www.loom.com/share/c975ebbc25e4428dbe1cd88a9dfbf4ca)*

---

## License

ISC — Dev Mahida
