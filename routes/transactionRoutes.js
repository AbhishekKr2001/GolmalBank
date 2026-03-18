const router = require('express').Router();
const authMiddleware = require('../middleware/auth');
const controller = require('../controllers/transactionController');

router.post('/deposit', authMiddleware, controller.deposit);
router.post('/withdraw', authMiddleware, controller.withdraw);
router.post('/transfer', authMiddleware, controller.transfer);

module.exports = router;