const express = require('express');
const { createBookController, RetrieveBooksController } = require('../../controllers/book/book.controller');

const route = express.Router();


// retirve books
route.get('/retrieve-books', RetrieveBooksController);

// create book data
route.post('/create-book', createBookController);

module.exports = route