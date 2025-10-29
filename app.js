const express = require('express');
const bodyParser = require('body-parser');
const bookRoutes = require('./src/routes/bookRoutes');
const errorHandler = require('./src/middlewares/errorHandler');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api/books', bookRoutes);

app.use(errorHandler);

module.exports = app;