const express = require('express');
const router = express.Router();
const auth = require('../controllers/auth.controller');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware');

router.post('/signup', auth.register);
router.post('/signin', auth.login);

// Example protected routes
router.get('/admin', verifyToken, isAdmin, (req, res) => {
  res.send({ message: 'Welcome Admin!' });
});

router.get('/user', verifyToken, (req, res) => {
  res.send({ message: 'Welcome User!', user: req.user });
});

module.exports = router;