export const getVerificationTemplate = (url: string) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ddd; padding: 20px; border-radius: 10px;">
      <h2 style="color: #333; text-align: center;">Welcome to Our App!</h2>
      <p>Thank you for registering. Please verify your email address to complete your setup.</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="${url}" 
           style="background-color: #007bff; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">
           Verify Email Address
        </a>
      </div>
      <p style="font-size: 12px; color: #777;">If the button doesn't work, copy and paste this link into your browser:</p>
      <p style="font-size: 12px; color: #007bff; word-break: break-all;">${url}</p>
      <hr style="border: none; border-top: 1px solid #eee; margin-top: 20px;">
      <p style="font-size: 11px; color: #aaa; text-align: center;">This link will expire in 24 hours.</p>
    </div>
  `;
};
