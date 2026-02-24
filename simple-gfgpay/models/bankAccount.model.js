const mongoose = require('mongoose');

const bankAccountSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    bankName: { type: String, required: true },
    accountNumber: { type: String, required: true },
    balance: { type: Number, default: 5000 }, // Simulated bank balance
}, { timestamps: true });

module.exports = mongoose.model('BankAccount', bankAccountSchema);
