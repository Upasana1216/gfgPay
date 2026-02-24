const Transaction = require('../models/transaction.model');

const getHistory = async (userId) => {
    return Transaction.find({
        $or: [{ sender: userId }, { receiver: userId }]
    }).sort({ createdAt: -1 });
};

module.exports = {
    getHistory
};
