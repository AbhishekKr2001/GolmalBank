const router = require('express').Router();
const authMiddleware = require('../middleware/auth');
const controller = require('../controllers/loanController');

router.post('/', authMiddleware, controller.applyLoan);

module.exports = router;