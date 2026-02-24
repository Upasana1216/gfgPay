const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/user.routes');
const transferRoutes = require('./routes/transfer.routes');
const bankRoutes = require('./routes/bankAccount.routes');
const transactionRoutes = require('./routes/transaction.routes');

const app = express();
app.use(express.json());

const MONGO_URI = 'mongodb://localhost:27017/simple-gfgpay';

// Database Connection
mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB', err));

// Routes
app.use('/', userRoutes);
app.use('/', transferRoutes);
app.use('/', bankRoutes);
app.use('/', transactionRoutes);

const PORT = 5001;
app.listen(PORT, () => {
    console.log(`Expanded Simple GFGPay running on port ${PORT}`);
});
