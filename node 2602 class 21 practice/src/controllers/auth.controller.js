const apiResponse = require('../utils/apiResponse');
const UserModel = require('../model/auth.model');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendEmail } = require('../helpers/sendEmail');
const { v4: uuidv4 } = require('uuid');

const signUpController = asyncHandler(async (req, res) => {

    const { username, email, password, age } = req.body;

    // const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const otpCode = uuidv4().toString().substring(0, 4);

    const user = new UserModel({
        username,
        email,
        password,
        age,
        otp: otpCode
    });

    await user.save();
    await sendEmail(email, username, otpCode);

    apiResponse(res, 200, true, 'User signed up successfully. Please check your email for OTP.', { user: req.body });
})

module.exports = { signUpController };