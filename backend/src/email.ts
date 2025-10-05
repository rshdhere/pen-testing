import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: "mohammedraashed10@gmail.com",
      pass: "vlhp tqoq pfka tuic"
      // security -> 2FA -> App Passwords
    }
      // host: "email-smtp.ap-south-1.amazonaws.com",
      // port: 587, // or 465
      // secure: false, // true for 465, false for 587
      // auth: {
      //   user: "AKIAYM7POKW7EEEEQRFZ",
      //   pass: "BB0IS202W1kdQNBAWchrn4xM1I44ewhOtijSJfNwF5kb"
      // }
  });

interface SendEmailParams {
  email: string;
  otp: number;
}

export async function sendEmail({ email, otp }: SendEmailParams) {
    try {
        const info = await transporter.sendMail({
          from: '"Penetration Testing" <mohammedraashed10@gmail.com>',
          to: email,
          subject: "OTP for validation",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 400px; margin: 0 auto; border: 1px solid #eee; border-radius: 8px; padding: 24px; background: #fafbfc;">
              <h2 style="color: #2d3748; text-align: center;">Your OTP Code</h2>
              <p style="font-size: 16px; color: #4a5568; text-align: center;">
                Please use the following One-Time Password (OTP) to proceed with your request:
              </p>
              <div style="font-size: 32px; font-weight: bold; color: #3182ce; text-align: center; margin: 24px 0;">
                ${otp}
              </div>
              <p style="font-size: 14px; color: #e53e3e; text-align: center;">
                <strong>Do not share this OTP with anyone.</strong>
              </p>
              <p style="font-size: 12px; color: #a0aec0; text-align: center; margin-top: 16px;">
                If you did not request this, please ignore this email.
              </p>
            </div>
          `
        });
    
        console.log("✅ Email sent:", info.messageId);
      } catch (err) {
        console.error("❌ Error sending email:", err);
      }
}