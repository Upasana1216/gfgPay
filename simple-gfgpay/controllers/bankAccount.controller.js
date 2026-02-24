const bankAccountService = require('../services/bankAccount.service');

const linkAccount = async (req, res) => {
    try {
        const account = await bankAccountService.linkAccount(req.user._id, req.body);
        res.status(201).send(account);
    } catch (e) {
        res.status(400).send({ error: e.message });
    }
};

const getAccounts = async (req, res) => {
    try {
        const accounts = await bankAccountService.getAccounts(req.user._id);
        res.send(accounts);
    } catch (e) {
        res.status(500).send({ error: e.message });
    }
};

const deposit = async (req, res) => {
    try {
        const { accountId, amount } = req.body;
        const result = await bankAccountService.deposit(req.user._id, accountId, amount);
        res.send({ message: 'Deposit successful', ...result });
    } catch (e) {
        res.status(400).send({ error: e.message });
    }
};

module.exports = {
    linkAccount,
    getAccounts,
    deposit
};
