const apiResponse = require('../utils/apiResponse');
const UserModel = require('../model/auth.model');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendEmail } = require('../helpers/sendEmail');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');

const signUpController = asyncHandler((req, res) => {
    const { username, email, password, age } = req.body;

    bcrypt.hash(password, 10, async function (err, hash) {
        if (err) {
            apiResponse(res, 500, false, err.message || "Internal Server Error");
        } else {
            const otpCode = uuidv4().toString().substring(0, 4);
            const otpExpirationTime = new Date(Date.now() + 1 * 60 * 1000);
            const user = new UserModel({
                username,
                email,
                password: hash,
                age,
                otp: otpCode,
                otpExpires: otpExpirationTime
            });

            await user.save();
            await sendEmail(email, username, otpCode);

            apiResponse(res, 200, true, 'User signed up successfully. Please check your email for OTP.', { user: req.body });
        }
    });
});

const verifyOtpController = asyncHandler(async (req, res) => {
    const { email, otp } = req.body;

    if (!email || !otp) {
        return apiResponse(res, 400, false, 'Email and OTP are required');
    }
    const user = await UserModel.findOne({ email });

    if (!user) {
        return apiResponse(res, 404, false, 'User not found');
    }
    if (user.isEmailVerified) {
        return apiResponse(res, 400, false, 'Email is already verified');
    }
    if (user.otp !== otp) {
        return apiResponse(res, 400, false, 'Invalid OTP code');
    }
    if (user.otpExpires && user.otpExpires < Date.now()) {
        return apiResponse(res, 400, false, 'OTP has expired. Please request a new one.');
    }
    user.isEmailVerified = true;
    user.otp = null;
    user.otpExpires = null;
    await user.save();

    apiResponse(res, 200, true, 'Email verified successfully! You can now log in.');
});

const resendOtpController = asyncHandler(async (req, res) => {
    const { email } = req.body;
    if (!email) {
        return apiResponse(res, 400, false, 'Email is required');
    }
    const user = await UserModel.findOne({ email });
    if (!user) {
        return apiResponse(res, 404, false, 'User not found with this email');
    }
    if (user.isEmailVerified) {
        return apiResponse(res, 400, false, 'Email is already verified. You can log in.');
    }
    const newOtpCode = uuidv4().toString().substring(0, 4);
    const newOtpExpirationTime = new Date(Date.now() + 1 * 60 * 1000);

    user.otp = newOtpCode;
    user.otpExpires = newOtpExpirationTime;
    await user.save();

    await sendEmail(email, user.username, newOtpCode);

    apiResponse(res, 200, true, 'A new OTP has been sent to your email.');
});

module.exports = { signUpController, verifyOtpController, resendOtpController };