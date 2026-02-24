const express = require('express');
const transactionController = require('../controllers/transaction.controller');
const auth = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/transactions', auth, transactionController.getHistory);

module.exports = router;
