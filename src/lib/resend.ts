import { Resend } from 'resend';
import { env } from '~/env';

export const resend = new Resend(env.RESEND_API_KEY);

interface WelcomeEmailData {
  to: string;
  userName: string;
  message: string;
}

export async function sendWelcomeEmail({ to, userName, message }: WelcomeEmailData) {
  try {
    const { data, error } = await resend.emails.send({
      from: 'Onboarding <welcome@job-ranker.com>', // Update with your verified domain
      to: [to],
      subject: 'Welcome to Our Platform!',
      html: `
				<!DOCTYPE html>
				<html>
					<head>
						<meta charset="utf-8">
						<meta name="viewport" content="width=device-width, initial-scale=1.0">
						<title>Welcome!</title>
					</head>
					<body style="font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
						<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center; border-radius: 10px 10px 0 0;">
							<h1 style="color: white; margin: 0; font-size: 28px;">Welcome Aboard! 🎉</h1>
						</div>

						<div style="background: #ffffff; padding: 40px 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
							<p style="font-size: 16px; margin-bottom: 20px;">Hi ${userName},</p>

							<div style="background: #f7fafc; border-left: 4px solid #667eea; padding: 20px; margin: 20px 0; border-radius: 4px;">
								<p style="margin: 0; white-space: pre-line;">${message}</p>
							</div>

							<p style="font-size: 16px; margin-top: 30px;">Ready to get started? Your personalized dashboard is waiting for you.</p>

							<div style="text-align: center; margin: 30px 0;">
								<a href="${env.NEXTAUTH_URL ?? 'http://localhost:3000'}/dashboard"
								   style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
								          color: white;
								          padding: 12px 30px;
								          text-decoration: none;
								          border-radius: 6px;
								          display: inline-block;
								          font-weight: bold;">
									Go to Dashboard
								</a>
							</div>

							<hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;">

							<p style="font-size: 14px; color: #718096; text-align: center;">
								If you have any questions, feel free to reach out to our support team.
							</p>
						</div>

						<div style="text-align: center; margin-top: 20px; color: #a0aec0; font-size: 12px;">
							<p>© ${new Date().getFullYear()} AI Onboarding. All rights reserved.</p>
						</div>
					</body>
				</html>
			`,
    });

    if (error) {
      console.error('Error sending email:', error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error('Error sending welcome email:', error);
    return { success: false, error };
  }
}
