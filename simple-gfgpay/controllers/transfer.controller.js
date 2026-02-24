const transferService = require('../services/transfer.service');

const transfer = async (req, res) => {
    try {
        const { receiverEmail, amount } = req.body;
        const senderId = req.user._id;

        const transaction = await transferService.initiateTransfer(senderId, receiverEmail, amount);
        res.send({ message: 'Transfer successful', transaction });
    } catch (e) {
        res.status(400).send({ error: e.message });
    }
};

module.exports = {
    transfer
};
