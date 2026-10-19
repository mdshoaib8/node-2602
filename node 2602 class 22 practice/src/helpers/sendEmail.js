const nodemailer = require("nodemailer");
const { getOtpEmailTemplate } = require('../utils/emailTemplates');

exports.sendEmail = async (email, username, otpCode) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    try {
        const htmlBody = getOtpEmailTemplate(username, otpCode);

        const info = await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: email,
            subject: "Verify Your JobBoard Account - OTP",
            text: `Your OTP is: ${otpCode}`,
            html: htmlBody,
        });

        // console.log("Message sent: %s", info.messageId);
    } catch (err) {
        console.error("Error while sending mail:", err);
    }
};