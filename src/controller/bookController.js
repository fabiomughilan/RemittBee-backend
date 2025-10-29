const bookService = require('../services/bookService');

module.exports = {
    async getAllBooks(req, res) {
        try {
            const { limit, lastEvaluatedKey, search } = req.query;

            const usingPagination = typeof limit !== 'undefined' || typeof lastEvaluatedKey !== 'undefined' || typeof search !== 'undefined';

            if (!usingPagination) {
                const books = await bookService.getAllBooks();
                return res.status(200).json(books);
            }

            const parsedLimit = parseInt(limit, 10) || 25;

            const result = await bookService.getAllBooks({ limit: parsedLimit, lastEvaluatedKey, search });

            return res.status(200).json(result);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving books', error: error.message });
        }
    },

    async createBook(req, res) {
        try {
            const newBook = await bookService.createBook(req.body);
            res.status(201).json(newBook);
        } catch (error) {
            res.status(400).json({ message: 'Error creating book', error: error.message });
        }
    },

    async updateBook(req, res) {
        const { id } = req.params;
        try {
            const updatedBook = await bookService.updateBook(id, req.body);
            if (!updatedBook) {
                return res.status(404).json({ message: 'Book not found' });
            }
            res.status(200).json(updatedBook);
        } catch (error) {
            res.status(400).json({ message: 'Error updating book', error: error.message });
        }
    },

    async deleteBook(req, res) {
        const { id } = req.params;
        try {
            const deletedBook = await bookService.deleteBook(id);
            if (!deletedBook) {
                return res.status(404).json({ message: 'Book not found' });
            }
            res.status(204).json(`Book with ID ${id} deleted successfully.`);
        } catch (error) {
            res.status(500).json({ message: 'Error deleting book', error: error.message });
        }
    }
};