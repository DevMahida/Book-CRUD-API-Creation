const express = require('express');
const { createBookController, retrieveBooksController, retrieveSingleBookController, deleteBookController, updateBookController, updateBookQtyController } = require('../../controllers/book/book.controller');

const route = express.Router();

// create book entry
route.post('/create-book', createBookController);

// retirve books data
route.get('/retrieve-books', retrieveBooksController);

// retrieve single book data
route.get('/retrieve-book/:id', retrieveSingleBookController)

//update book detials
route.put('/update-book-data', updateBookController);

// update book qty field
route.patch('/update-book-qty', updateBookQtyController);

// delete book entry
route.delete('/delete-book/:id', deleteBookController);

module.exports = route