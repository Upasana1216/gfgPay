const userService = require('../services/user.service');

const register = async (req, res) => {
    try {
        const user = await userService.createUser(req.body);
        res.status(201).send(user);
    } catch (e) {
        res.status(400).send({ error: e.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await userService.loginUser(email, password);
        res.send(result);
    } catch (e) {
        res.status(400).send({ error: e.message });
    }
};

const getBalance = async (req, res) => {
    try {
        const balance = await userService.getUserBalance(req.user._id);
        res.send({ balance });
    } catch (e) {
        res.status(500).send({ error: e.message });
    }
};

module.exports = {
    register,
    login,
    getBalance
};
