const express = require('express');
const router = express.Router();

const { Login, Register } = require('../controllers/userControllers');
const limiter = require('../controllers/middlewares/rateLimiter');

router.post('/login', limiter, Login);
router.post('/register', limiter, Register);

module.exports = router;