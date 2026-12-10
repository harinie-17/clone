
const mongoose = require('mongoose');

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database connected successfully");
    }
    catch (err) {
        console.log("Error connecting to Database:", err);
        throw err;
    }
};

module.exports = connectDb;
