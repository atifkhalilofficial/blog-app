const express = require('express');
const router = express.Router();
const { register, login, getProfile } = require('../Controller/UserController');
const { protect } = require('../Middleware/check');

console.log('register type:', typeof register);
console.log('login type:', typeof login);
console.log('getProfile type:', typeof getProfile);
console.log('protect type:', typeof protect);

router.post('/register', register);
router.post('/login', login);
router.get('/profile', protect, getProfile);

module.exports = router;