const nodemailer = require('nodemailer');

// GMAIL SETUP INSTRUCTIONS:
// 1. Go to https://myaccount.google.com/apppasswords
// 2. Create a new App Password (select "Mail" and "Other")
// 3. Copy the 16-character password
// 4. Replace EMAIL_USER and EMAIL_PASS below

// For production, use environment variables:
// const EMAIL_USER = process.env.EMAIL_USER;
// const EMAIL_PASS = process.env.EMAIL_PASS;

const EMAIL_USER = 'your-email@gmail.com';  // Replace with your Gmail
const EMAIL_PASS = 'your-app-password';      // Replace with your App Password (16 chars, no spaces)

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS
    }
});

const sendStaffCredentials = async (email, name, password, role) => {
    const mailOptions = {
        from: '"LuxuryStay Hospitality" <admin@luxurystay.com>',
        to: email,
        subject: 'Your LuxuryStay Staff Account Credentials',
        html: `
            <div style="font-family: 'Georgia', serif; padding: 20px; border: 1px solid #0B1C2D; max-width: 600px;">
                <h1 style="color: #0B1C2D; border-bottom: 2px solid #C9A24D; padding-bottom: 10px;">Welcome to the Team, ${name}!</h1>
                <p>An account has been created for you as a <strong>${role}</strong> at LuxuryStay Hospitality.</p>
                <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
                    <p style="margin: 5px 0;"><strong>Email:</strong> ${email}</p>
                    <p style="margin: 5px 0;"><strong>Permanent Password:</strong> <span style="color: #C9A24D; font-size: 1.2em;">${password}</span></p>
                </div>
                <p>Please use these credentials to log in via the <strong>Member Login</strong> portal on our website.</p>
                <p style="font-style: italic; color: #666;">"The art of living well starts here."</p>
                <div style="margin-top: 30px; font-size: 0.8em; color: #999; text-align: center;">
                    &copy; 2026 LuxuryStay Hospitality Group.
                </div>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Credentials email sent to ${email}`);
        return true;
    } catch (error) {
        console.error('Error sending email:', error);
        return false;
    }
};

const sendPasswordResetOTP = async (email, name, otp) => {
    const mailOptions = {
        from: '"LuxuryStay Hospitality" <admin@luxurystay.com>',
        to: email,
        subject: 'Password Reset Request - LuxuryStay',
        html: `
            <div style="font-family: 'Georgia', serif; padding: 30px; border: 1px solid #0B1C2D; max-width: 600px; background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);">
                <div style="text-align: center; margin-bottom: 30px;">
                    <h1 style="color: #0B1C2D; margin: 0; font-size: 28px;">LuxuryStay</h1>
                    <p style="color: #C9A24D; margin: 5px 0 0; letter-spacing: 3px; font-size: 12px;">HOSPITALITY GROUP</p>
                </div>
                
                <div style="border-top: 2px solid #C9A24D; padding-top: 25px;">
                    <h2 style="color: #0B1C2D; margin-bottom: 20px;">Password Reset Request</h2>
                    <p style="color: #333; line-height: 1.6;">Dear ${name || 'Valued Guest'},</p>
                    <p style="color: #333; line-height: 1.6;">We received a request to reset your password. Use the verification code below to proceed:</p>
                    
                    <div style="background: #0B1C2D; padding: 25px; border-radius: 8px; text-align: center; margin: 25px 0;">
                        <p style="margin: 0 0 10px; color: #C9A24D; font-size: 12px; letter-spacing: 2px;">YOUR VERIFICATION CODE</p>
                        <p style="margin: 0; font-size: 36px; letter-spacing: 8px; color: #fff; font-weight: bold;">${otp}</p>
                    </div>
                    
                    <p style="color: #666; font-size: 14px; line-height: 1.6;">This code will expire in <strong>15 minutes</strong>. If you did not request this reset, please ignore this email or contact our concierge.</p>
                </div>
                
                <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center;">
                    <p style="color: #999; font-size: 12px; margin: 0;">&copy; 2026 LuxuryStay Hospitality Group</p>
                    <p style="color: #C9A24D; font-style: italic; font-size: 13px; margin: 10px 0 0;">"The art of living well starts here."</p>
                </div>
            </div>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Password reset OTP sent to ${email}`);
        return true;
    } catch (error) {
        console.error('Error sending password reset email:', error);
        return false;
    }
};

module.exports = { sendStaffCredentials, sendPasswordResetOTP };
