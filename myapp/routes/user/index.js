const express = require('express');
const router = express.Router();

router.use('/register', require('./register'));
router.use('/list', require('./list'));

module.exports = router;
