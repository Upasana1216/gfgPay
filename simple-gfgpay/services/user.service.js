const User = require('../models/user.model');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'simple-secret';

const createUser = async (userData) => {
    const user = new User(userData);
    await user.save();
    return user;
};

const loginUser = async (email, password) => {
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
        throw new Error('Invalid login credentials');
    }
    const token = jwt.sign({ id: user._id }, JWT_SECRET);
    return { user, token };
};

const getUserBalance = async (userId) => {
    const user = await User.findById(userId);
    if (!user) throw new Error('User not found');
    return user.balance;
};

module.exports = {
    createUser,
    loginUser,
    getUserBalance
};
