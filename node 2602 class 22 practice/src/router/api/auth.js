const express = require('express');
const { signUpController, verifyOtpController, resendOtpController } = require('../../controllers/auth.controller');
const router = express.Router();


// url: http://localhost:3000/api/auth/signup
router.post('/signup', signUpController);
// url: http://localhost:3000/api/auth/verify-otp
router.post('/verify-otp', verifyOtpController);
// url: http://localhost:3000/api/auth/resend-otp
router.post('/resend-otp', resendOtpController);

module.exports = router;