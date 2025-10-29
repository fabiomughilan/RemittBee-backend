const app = require('./app');
const connectDB = require('./src/db/mongoose');
const config = require('./src/config');

const PORT = process.env.PORT || config.port || 3000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('Database connection error:', err);
        process.exit(1);
    });