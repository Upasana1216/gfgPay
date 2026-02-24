const express = require('express');
const bankAccountController = require('../controllers/bankAccount.controller');
const auth = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/banks/link', auth, bankAccountController.linkAccount);
router.get('/banks', auth, bankAccountController.getAccounts);
router.post('/banks/deposit', auth, bankAccountController.deposit);

module.exports = router;
