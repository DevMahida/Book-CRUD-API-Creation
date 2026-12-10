const express = require('express');
const { createBookController, retrieveBooksController, deleteBookController, updateBookController } = require('../../controllers/book/book.controller');

const route = express.Router();

// create book entry
route.post('/create-book', createBookController);

// retirve books data
route.get('/retrieve-books', retrieveBooksController);

//update book detials
route.put('/update-book-data', updateBookController);

// delete book entry
route.delete('/delete-book/:id', deleteBookController);

module.exports = route