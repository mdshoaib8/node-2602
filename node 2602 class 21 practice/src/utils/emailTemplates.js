const getOtpEmailTemplate = (username, otpCode) => {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>OTP Verification</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #f4f6f8; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
        <table role="presentation" style="width: 100%; border-collapse: collapse; background-color: #f4f6f8; padding: 20px;">
            <tr>
                <td align="center">
                    <table role="presentation" style="max-width: 600px; width: 100%; border-collapse: collapse; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); overflow: hidden;">
                        
                        <!-- Header -->
                        <tr>
                            <td style="background-color: #0f172a; padding: 30px; text-align: center; color: #ffffff;">
                                <h1 style="margin: 0; font-size: 24px; font-weight: 700; letter-spacing: 0.5px;">JobBoard</h1>
                                <p style="margin: 5px 0 0; font-size: 14px; color: #94a3b8;">Find your dream job today</p>
                            </td>
                        </tr>

                        <!-- Body Content -->
                        <tr>
                            <td style="padding: 40px 30px; color: #334155;">
                                <h2 style="margin-top: 0; font-size: 20px; color: #0f172a;">Hello, ${username}!</h2>
                                <p style="font-size: 15px; line-height: 1.6; color: #475569;">
                                    Thank you for registering on <strong>JobBoard</strong>. To verify your email address and complete your signup, please use the One-Time Password (OTP) below:
                                </p>

                                <!-- OTP Box -->
                                <table role="presentation" style="margin: 30px auto; border-collapse: collapse;">
                                    <tr>
                                        <td style="background-color: #f8fafc; border: 2px dashed #cbd5e1; border-radius: 6px; padding: 15px 30px; text-align: center; letter-spacing: 6px; font-size: 32px; font-weight: 700; color: #2563eb;">
                                            ${otpCode}
                                        </td>
                                    </tr>
                                </table>

                                <p style="font-size: 14px; line-height: 1.5; color: #64748b; margin-bottom: 0;">
                                    This OTP is valid for <strong>10 minutes</strong>. If you did not request this, please ignore this email.
                                </p>
                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td style="background-color: #f8fafc; padding: 20px 30px; text-align: center; border-top: 1px solid #e2e8f0;">
                                <p style="margin: 0; font-size: 12px; color: #94a3b8;">
                                    &copy; ${new Date().getFullYear()} JobBoard. All rights reserved.
                                </p>
                            </td>
                        </tr>

                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;
};

module.exports = { getOtpEmailTemplate };