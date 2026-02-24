const mongoose = require('mongoose');
const User = require('../models/user.model');
const Transaction = require('../models/transaction.model');

/**
 * Core Transfer Logic
 */
const initiateTransfer = async (senderId, receiverEmail, amount) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const sender = await User.findById(senderId).session(session);
        if (!sender) throw new Error('Sender not found');

        if (sender.balance < amount) {
            throw new Error('Insufficient balance');
        }

        const receiver = await User.findOne({ email: receiverEmail }).session(session);
        if (!receiver) {
            throw new Error('Receiver not found');
        }

        if (sender._id.equals(receiver._id)) {
            throw new Error('Cannot transfer to yourself');
        }

        // Update balances
        sender.balance -= amount;
        receiver.balance += amount;

        await sender.save({ session });
        await receiver.save({ session });

        // Create transaction record
        const transaction = new Transaction({
            sender: sender._id,
            receiver: receiver._id,
            amount: amount,
            status: 'completed'
        });
        await transaction.save({ session });

        await session.commitTransaction();
        return transaction;
    } catch (e) {
        await session.abortTransaction();
        throw e;
    } finally {
        session.endSession();
    }
};

module.exports = {
    initiateTransfer
};
