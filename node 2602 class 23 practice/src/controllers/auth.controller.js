const apiResponse = require('../utils/apiResponse');
const UserModel = require('../model/auth.model');
const { asyncHandler } = require('../utils/asyncHandler');
const { sendEmail } = require('../helpers/sendEmail');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const signUpController = asyncHandler(async (req, res) => {
    const { username, email, password, age } = req.body;

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const otpCode = uuidv4().toString().substring(0, 4);
    const otpExpirationTime = new Date(Date.now() + 1 * 60 * 1000);

    const user = new UserModel({
        username,
        email,
        password: hashedPassword,
        age,
        otp: otpCode,
        otpExpires: otpExpirationTime
    });

    await user.save();
    await sendEmail(email, username, otpCode);

    apiResponse(res, 200, true, 'User signed up successfully. Please check your email for OTP.', { user: req.body });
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

const signInController = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return apiResponse(res, 400, false, 'Email and password are required');
    }
    const user = await UserModel.findOne({ email }).select("+password");
    if (!user) {
        return apiResponse(res, 404, false, 'Invalid email or password');
    }
    if (!user.isEmailVerified) {
        return apiResponse(res, 403, false, 'Please verify your email first before logging in.');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return apiResponse(res, 401, false, 'Invalid email or password');
    }
    jwt.sign(
        { email: user.email, id: user._id, role: user.role },
        process.env.privateKey,
        { expiresIn: '1d' },
        function (err, token) {
            if (err) {
                return apiResponse(res, 500, false, 'Token generation failed');
            }
            return apiResponse(res, 200, true, 'Signed in successfully!', {
                user: {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    role: user.role,
                    isActive: user.isActive,
                    isEmailVerified: user.isEmailVerified,
                },
                token: token
            });
        }
    );
});

module.exports = {
    signUpController,
    verifyOtpController,
    resendOtpController,
    signInController
};