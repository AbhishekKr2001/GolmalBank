const router = require('express').Router();
const auth = require('../middleware/auth');
const controller = require('../controllers/fdController');

router.post('/', auth, controller.createFD);

module.exports = router;