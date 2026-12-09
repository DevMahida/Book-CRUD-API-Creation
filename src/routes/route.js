const express = require('express');
const BookRoute = require('./book/book.route');

const routes = express.Router();

routes.use('/book',BookRoute);

module.exports = routes;