const express = require('express');
const router = express.Router();
const { loginUser, registerUser, getAllUsers } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/', getAllUsers);

module.exports = router;
