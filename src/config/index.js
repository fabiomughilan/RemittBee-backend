const dotenv = require('dotenv');

dotenv.config();

const config = {
  mongoURI: process.env.MONGO_URI || 'mongodb://localhost:27017/book-management',
  port: process.env.PORT || 3000,
};

module.exports = config;