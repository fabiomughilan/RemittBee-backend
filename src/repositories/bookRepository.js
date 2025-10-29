const Book = require('../models/bookmodel');
const mongoose = require('mongoose');

class BookRepository {
    
    async getAllBooks(options) {
        if (!options) {
            return await Book.find();
        }

        const { limit, lastEvaluatedKey, search } = options;

        const query = {};

        if (search) {
            const re = new RegExp(search, 'i');
            query.$or = [ { title: re }, { author: re } ];
        }

        if (lastEvaluatedKey) {
     
            try {
                query._id = { $gt: mongoose.Types.ObjectId(lastEvaluatedKey) };
            } catch (err) {
               
            }
        }

        const items = await Book.find(query).sort({ _id: 1 }).limit(limit);

        let newLastKey = null;
        if (items.length === limit) {
            newLastKey = items[items.length - 1]._id.toString();
        }

        return { items, lastEvaluatedKey: newLastKey };
    }

    async getBookById(id) {
        return await Book.findById(id);
    }

    async createBook(bookData) {
        const book = new Book(bookData);
        return await book.save();
    }

    async updateBook(id, bookData) {
        return await Book.findByIdAndUpdate(id, bookData, { new: true });
    }

    async deleteBook(id) {
        return await Book.findByIdAndDelete(id);
    }
}

module.exports = new BookRepository();