const express = require('express');
const BookRoute = require('./book/book.route');

const routes = express.Router();

// Book 
routes.use('/book',BookRoute);

// user

module.exports = routes;