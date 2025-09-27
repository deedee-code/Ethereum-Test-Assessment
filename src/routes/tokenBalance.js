const express = require('express');
const router = express.Router();
const tokenBalanceController = require('../controllers/tokenBalanceController');

router.get('/:address/:tokenAddress', tokenBalanceController.getTokenBalance);

module.exports = router;