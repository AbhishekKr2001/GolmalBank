const router = require('express').Router();
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const controller = require('../controllers/adminController');

router.put('/loan/approve/:id', auth, adminAuth, controller.approveLoan);
router.put('/loan/reject/:id', auth, adminAuth, controller.rejectLoan);
router.put('/user/deactivate/:id', auth, adminAuth, controller.deactivateUser);

module.exports = router;