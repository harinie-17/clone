
require('dotenv').config();

const app = require('./app');
const connectDb = require('./config/db');

const startServer = async () => {
    try {
        await connectDb();

        app.listen(process.env.PORT || 4524, () => {
            console.log(`Server is running on port ${process.env.PORT || 4524}`);
        });

    } catch (err) {
        console.log("Server startup failed:", err);
        process.exit(1);
    }
};

startServer();
