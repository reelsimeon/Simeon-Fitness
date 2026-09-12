import nodemailer from 'nodemailer';

interface EmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
}

interface EmailConfig {
  gmailAddress: string;
  clientId: string;
  clientSecret: string;
  refreshToken: string;
}

let transporter: nodemailer.Transporter | null = null;

/**
 * Initialize Nodemailer transporter with Gmail OAuth2
 */
export function initializeEmailService(config: EmailConfig): nodemailer.Transporter {
  if (transporter) {
    return transporter;
  }

  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      type: 'OAuth2',
      user: config.gmailAddress,
      clientId: config.clientId,
      clientSecret: config.clientSecret,
      refreshToken: config.refreshToken,
      accessToken: undefined, // Will be generated automatically
    },
  });

  console.log('✅ Email service initialized with Gmail OAuth2');
  return transporter;
}

/**
 * Send a single email
 */
export async function sendEmail(options: EmailOptions): Promise<{ success: boolean; messageId?: string; error?: string }> {
  try {
    if (!transporter) {
      return {
        success: false,
        error: 'Email service not initialized. Check Gmail OAuth configuration.',
      };
    }

    const info = await transporter.sendMail({
      from: process.env.GMAIL_ADDRESS || 'noreply@simeonfitness.com',
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text || options.html.replace(/<[^>]*>/g, ''),
      headers: {
        'X-Mailer': 'Simeon Fitness Pro',
        'X-Service': 'Fitness Tips Broadcaster',
      },
    });

    console.log('✅ Email sent successfully:', info.messageId);
    return {
      success: true,
      messageId: info.messageId,
    };
  } catch (err: any) {
    console.error('❌ Email send error:', err.message);
    return {
      success: false,
      error: err.message || 'Failed to send email',
    };
  }
}

/**
 * Send bulk emails to multiple recipients
 */
export async function sendBulkEmails(
  recipients: string[],
  subject: string,
  html: string,
  batchSize: number = 5
): Promise<{ successful: number; failed: number; errors: string[] }> {
  const errors: string[] = [];
  let successful = 0;
  let failed = 0;

  // Send in batches to avoid overwhelming the email service
  for (let i = 0; i < recipients.length; i += batchSize) {
    const batch = recipients.slice(i, i + batchSize);

    const results = await Promise.all(
      batch.map((email) =>
        sendEmail({
          to: email,
          subject,
          html,
        })
      )
    );

    results.forEach((result, idx) => {
      if (result.success) {
        successful++;
      } else {
        failed++;
        if (result.error) errors.push(`${batch[idx]}: ${result.error}`);
      }
    });

    // Small delay between batches
    if (i + batchSize < recipients.length) {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  return { successful, failed, errors };
}

/**
 * Build HTML email template for daily fitness tip
 */
export function buildDailyTipEmail(
  subscriberName: string,
  tipTitle: string,
  tipContent: string,
  actionChallenge: string,
  broadcastText: string
): string {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Simeon Fitness - Daily Tip</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
          line-height: 1.6;
          color: #1f2937;
          background-color: #f9fafb;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
          background: linear-gradient(135deg, #f97316 0%, #fb923c 100%);
          color: white;
          padding: 40px 20px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
          font-weight: 900;
          letter-spacing: -0.5px;
        }
        .header p {
          margin: 10px 0 0;
          font-size: 14px;
          opacity: 0.95;
        }
        .content {
          padding: 40px 30px;
        }
        .greeting {
          font-size: 16px;
          font-weight: 600;
          color: #059669;
          margin-bottom: 10px;
        }
        .tip-title {
          font-size: 22px;
          font-weight: 900;
          color: #1f2937;
          margin: 20px 0 15px;
          line-height: 1.3;
        }
        .tip-content {
          background-color: #f0fdf4;
          border-left: 4px solid #10b981;
          padding: 15px;
          margin: 20px 0;
          border-radius: 8px;
          font-size: 14px;
          line-height: 1.7;
        }
        .action-challenge {
          background-color: #fef3c7;
          border-left: 4px solid #f59e0b;
          padding: 15px;
          margin: 20px 0;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
        }
        .action-challenge strong {
          color: #d97706;
        }
        .broadcast-section {
          background-color: #eff6ff;
          border-left: 4px solid #3b82f6;
          padding: 15px;
          margin: 20px 0;
          border-radius: 8px;
          font-size: 13px;
          font-family: 'Monaco', 'Courier New', monospace;
          white-space: pre-wrap;
          word-break: break-word;
          color: #1e40af;
        }
        .cta-button {
          display: inline-block;
          background-color: #059669;
          color: white;
          padding: 12px 30px;
          border-radius: 8px;
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
          margin-top: 20px;
          text-align: center;
        }
        .cta-button:hover {
          background-color: #047857;
        }
        .footer {
          background-color: #f3f4f6;
          padding: 20px;
          text-align: center;
          font-size: 12px;
          color: #6b7280;
          border-top: 1px solid #e5e7eb;
        }
        .footer a {
          color: #f97316;
          text-decoration: none;
        }
        .footer p {
          margin: 5px 0;
        }
        .badge {
          display: inline-block;
          background-color: #fef3c7;
          color: #92400e;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 10px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🇳🇬 SIMEON FITNESS PRO</h1>
          <p>Your Daily Glow-Up & Power Coaching</p>
        </div>
        <div class="content">
          <div class="greeting">Good morning, ${subscriberName}!</div>
          <div class="badge">⚡ DAILY TIP FROM COACH SIMEON</div>
          <h2 class="tip-title">${tipTitle}</h2>
          <div class="tip-content">
            <strong>💡 Coach's Insight:</strong><br>
            ${tipContent}
          </div>
          <div class="action-challenge">
            <strong>🎯 Today's Action Challenge:</strong><br>
            ${actionChallenge}
          </div>
          <div class="broadcast-section">
            <strong>📱 Share with Your Squad:</strong><br><br>
${broadcastText}
          </div>
          <a href="https://simeonfitness.ai.studio/" class="cta-button">👉 Go to Your Dashboard</a>
        </div>
        <div class="footer">
          <p><strong>Simeon Fitness Pro | Nigeria's #1 Fitness Model Coach</strong></p>
          <p>💪 Your training streak continues! Keep showing up for yourself.</p>
          <p><a href="https://simeonfitness.ai.studio/">Web App</a> • <a href="https://wa.me/2348012345678">WhatsApp</a> • <a href="https://t.me/reelsimeon">Telegram</a></p>
          <p style="margin-top: 15px; border-top: 1px solid #e5e7eb; padding-top: 10px;">© ${new Date().getFullYear()} Simeon Fitness. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Build HTML email template for admin broadcast
 */
export function buildAdminBroadcastEmail(
  subscriberName: string,
  subject: string,
  htmlContent: string
): string {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${subject}</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
          line-height: 1.6;
          color: #1f2937;
          background-color: #f9fafb;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
          background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
          color: white;
          padding: 30px 20px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 24px;
          font-weight: 900;
        }
        .content {
          padding: 40px 30px;
        }
        .greeting {
          font-size: 16px;
          font-weight: 600;
          color: #059669;
          margin-bottom: 15px;
        }
        .subject-line {
          font-size: 20px;
          font-weight: 900;
          color: #1f2937;
          margin: 20px 0;
        }
        .message {
          font-size: 15px;
          line-height: 1.8;
          color: #374151;
        }
        .footer {
          background-color: #f3f4f6;
          padding: 20px;
          text-align: center;
          font-size: 12px;
          color: #6b7280;
          border-top: 1px solid #e5e7eb;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🇳🇬 SIMEON FITNESS PRO</h1>
        </div>
        <div class="content">
          <div class="greeting">Wassup Squad, ${subscriberName}!</div>
          <div class="subject-line">${subject}</div>
          <div class="message">${htmlContent}</div>
        </div>
        <div class="footer">
          <p>© ${new Date().getFullYear()} Simeon Fitness. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
