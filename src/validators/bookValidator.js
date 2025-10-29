const { body, validationResult } = require('express-validator');

const bookValidator = [
    body('title')
        .notEmpty()
        .withMessage('Title is required')
        .isString()
        .withMessage('Title must be a string'),
    body('author')
        .notEmpty()
        .withMessage('Author is required')
        .isString()
        .withMessage('Author must be a string'),
    body('publishedDate')
        .optional()
        .isISO8601()
        .withMessage('Published date must be a valid date'),
    body('isbn')
        .optional()
        .isString()
        .withMessage('ISBN must be a string'),
];

const validateBook = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

module.exports = {
    bookValidator,
    validateBook,
};