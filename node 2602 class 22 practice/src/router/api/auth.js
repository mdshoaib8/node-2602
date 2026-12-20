const express = require('express');
const {
    signUpController,
    verifyOtpController,
    resendOtpController,
    signInController
} = require('../../controllers/auth.controller');
const verifyToken = require('../../middleware/verifyToken');
const apiResponse = require('../../utils/apiResponse');

const router = express.Router();

// url: http://localhost:3000/api/auth/signup
// json: { "username": "Hex Rush", "email": "hexrush5@gmail.com", "password": "12345678", "age": 25 }
router.post('/signup', signUpController);

// url: http://localhost:3000/api/auth/verify-otp
// json: { "email": "hexrush5@gmail.com", "otp": "6fb7" }
router.post('/verify-otp', verifyOtpController);

// url: http://localhost:3000/api/auth/resend-otp
// json: { "email": "hexrush5@gmail.com" }
router.post('/resend-otp', resendOtpController);

// url: http://localhost:3000/api/auth/signin
// json: { "email": "hexrush5@gmail.com", "password": "12345678" }
router.post('/signin', signInController);

// url: http://localhost:3000/api/auth/profile (Protected Route)
// Headers: (Key: Authorization, Value: Bearer <token>)
router.get('/profile', verifyToken, (req, res) => {
    apiResponse(res, 200, true, 'Profile fetched successfully!', {
        user: req.user
    });
});

module.exports = router;