const BankAccount = require('../models/bankAccount.model');
const User = require('../models/user.model');
const Transaction = require('../models/transaction.model');
const mongoose = require('mongoose');

const linkAccount = async (userId, bankData) => {
    const account = new BankAccount({ ...bankData, user: userId });
    await account.save();
    return account;
};

const getAccounts = async (userId) => {
    return BankAccount.find({ user: userId });
};

const deposit = async (userId, accountId, amount) => {
    const session = await mongoose.startSession();
    session.startTransaction();
    try {
        const bankAccount = await BankAccount.findOne({ _id: accountId, user: userId }).session(session);
        if (!bankAccount) throw new Error('Bank account not found');
        if (bankAccount.balance < amount) throw new Error('Insufficient bank balance');

        const user = await User.findById(userId).session(session);
        if (!user) throw new Error('User not found');

        bankAccount.balance -= amount;
        user.balance += amount;

        await bankAccount.save({ session });
        await user.save({ session });

        const transaction = new Transaction({
            sender: user._id, // In this simple case, the user "sends" to themselves from bank
            receiver: user._id,
            amount: amount,
            status: 'completed'
        });
        // For a real scenario, we might add a 'type' field like 'deposit'
        await transaction.save({ session });

        await session.commitTransaction();
        return { userBalance: user.balance, bankBalance: bankAccount.balance };
    } catch (e) {
        await session.abortTransaction();
        throw e;
    } finally {
        session.endSession();
    }
};

module.exports = {
    linkAccount,
    getAccounts,
    deposit
};
