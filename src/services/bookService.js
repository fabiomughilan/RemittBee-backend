const BookRepository = require('../repositories/bookRepository');

class BookService {
   
    async getAllBooks(options) {
        if (!options) {
            return await BookRepository.getAllBooks();
        }
        return await BookRepository.getAllBooks(options);
    }

    async createBook(bookData) {
        return await BookRepository.createBook(bookData);
    }

    async updateBook(id, bookData) {
        return await BookRepository.updateBook(id, bookData);
    }

    async deleteBook(id) {
        return await BookRepository.deleteBook(id);
    }
}

module.exports = new BookService();