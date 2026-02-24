const express = require('express');
const transferController = require('../controllers/transfer.controller');
const auth = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/transfer', auth, transferController.transfer);

module.exports = router;
