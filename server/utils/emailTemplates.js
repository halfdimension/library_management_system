export function generateVerificationOtpEmailTemplate(otpCode) {
    return `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 30px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
        <h2 style="color: #2d3436; text-align: center; font-size: 28px;">🔐 Email Verification</h2>
        <p style="font-size: 16px; color: #555;">Hello 👋,</p>
        <p style="font-size: 16px; color: #555;">Thanks for signing up! Use the OTP below to verify your email address:</p>
        
        <div style="text-align: center; margin: 30px 0;">
          <span style="display: inline-block; background: #ffffff; border: 2px dashed #0984e3; padding: 16px 32px; font-size: 32px; font-weight: 700; color: #0984e3; border-radius: 10px;">
            ${otpCode}
          </span>
        </div>
  
        <p style="font-size: 16px; color: #555;">⏱️ This code is valid for <strong>5 minutes</strong>.</p>
        <p style="font-size: 16px; color: #e17055;">⚠️ Do not share this code with anyone.</p>
        <p style="font-size: 14px; color: #888;">If you did not request this verification, you can safely ignore this email.</p>
  
        <footer style="margin-top: 40px; text-align: center; font-size: 14px; color: #aaa;">
          <p>Thanks,<br><strong>The BookWorm Team</strong></p>
          <p style="font-size: 12px; color: #bbb;">This is an automated email, please do not reply.</p>
        </footer>
      </div>
    `;
}
  
export function generateForgotPasswordEmailTemplate(resetUrl) {
  const token = resetUrl.split("/").pop();

  return `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 30px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
      <h2 style="color: #2d3436; text-align: center; font-size: 28px;">🔐 Reset Your Password</h2>
      
      <p style="font-size: 16px; color: #555;">Hello 👋,</p>
      <p style="font-size: 16px; color: #555;">We received a request to reset your password for your <strong>BookWorm Library</strong> account. Click the button below to set a new password:</p>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="${resetUrl}" style="background-color: #0984e3; color: #fff; padding: 14px 28px; text-decoration: none; font-size: 16px; border-radius: 8px;">Reset Password</a>
      </div>

      <p style="font-size: 16px; color: #555;">⏱️ This link is valid for <strong>15 minutes</strong>.</p>
      <p style="font-size: 16px; color: #e17055;">⚠️ If you didn't request a password reset, just ignore this email.</p>

      <hr style="margin: 30px 0; border: none; border-top: 1px solid #ddd;">

      <p style="font-size: 14px; color: #555;">
        🔑 <strong>Your token is:</strong><br>
        <code style="background: #eee; padding: 8px 12px; display: inline-block; border-radius: 6px; font-size: 15px; margin-top: 10px;">${token}</code>
      </p>

      <footer style="margin-top: 40px; text-align: center; font-size: 14px; color: #aaa;">
        <p>Thanks,<br><strong>The BookWorm Team</strong></p>
        <p style="font-size: 12px; color: #bbb;">This is an automated email, please do not reply.</p>
      </footer>
    </div>
  `;
}


