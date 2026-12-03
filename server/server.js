const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const employeeRoutes = require('./routes/employeeRoutes');

app.get('/', (req, res) => {
    res.send('CorpDirectory API is running!');
});

app.use('/api/employees', employeeRoutes);

// Database configuration
const dbURI = process.env.MONGO_URI ||
    'mongodb://127.0.0.1:27017/employeedirectory';

const PORT = process.env.PORT || 5000;

// Start application
async function startServer() {
    try {
        await mongoose.connect(dbURI);
        console.log('Successfully connected to MongoDB');

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1);
    }
}

startServer();
