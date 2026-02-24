const transactionService = require('../services/transaction.service');

const getHistory = async (req, res) => {
    try {
        const history = await transactionService.getHistory(req.user._id);
        res.send(history);
    } catch (e) {
        res.status(500).send({ error: e.message });
    }
};

module.exports = {
    getHistory
};
