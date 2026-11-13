import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

export interface EmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
}

export interface EmailConfig {
  gmailAddress: string;
  clientId?: string;
  clientSecret?: string;
  refreshToken?: string;
  appPassword?: string;
}

export interface EmailSendResult {
  success: boolean;
  messageId?: string;
  simulated?: boolean;
  error?: string;
  recipient?: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const CONFIG_FILE = path.join(DATA_DIR, 'email_config.json');

let transporter: nodemailer.Transporter | null = null;
let currentConfig: EmailConfig | null = null;

/**
 * Load saved email config from data/email_config.json
 */
export function loadSavedEmailConfig(): Partial<EmailConfig> {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(CONFIG_FILE)) {
      const content = fs.readFileSync(CONFIG_FILE, 'utf-8');
      return JSON.parse(content);
    }
  } catch (err) {
    console.error('Error loading saved email config:', err);
  }
  return {};
}

/**
 * Persist email config to data/email_config.json
 */
export function saveSavedEmailConfig(config: Partial<EmailConfig>): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const existing = loadSavedEmailConfig();
    const merged = { ...existing, ...config };
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(merged, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving email config:', err);
  }
}

/**
 * Check if real Gmail credentials are configured
 */
export function isEmailConfigured(): boolean {
  const saved = loadSavedEmailConfig();
  const email = currentConfig?.gmailAddress || process.env.GMAIL_ADDRESS || saved.gmailAddress || '';
  const appPass = currentConfig?.appPassword || process.env.GMAIL_APP_PASSWORD || saved.appPassword || '';
  const clientId = currentConfig?.clientId || process.env.GMAIL_CLIENT_ID || saved.clientId || '';
  const clientSecret = currentConfig?.clientSecret || process.env.GMAIL_CLIENT_SECRET || saved.clientSecret || '';
  const refreshToken = currentConfig?.refreshToken || process.env.GMAIL_REFRESH_TOKEN || saved.refreshToken || '';

  const hasEmail = Boolean(email && email.includes('@') && !email.includes('YOUR_'));
  const hasAppPass = Boolean(appPass && appPass.trim().length > 6 && !appPass.includes('YOUR_'));
  const hasOAuth = Boolean(
    clientId && clientSecret && refreshToken &&
    !clientId.includes('YOUR_') &&
    !clientSecret.includes('YOUR_') &&
    !refreshToken.includes('YOUR_')
  );

  return hasEmail && (hasAppPass || hasOAuth);
}

/**
 * Verify current email transporter connection
 */
export async function verifyEmailConnection(): Promise<{ success: boolean; error?: string }> {
  if (!transporter) {
    initializeEmailService();
  }
  if (!transporter || !isEmailConfigured()) {
    return {
      success: false,
      error: 'Gmail credentials not configured. Please supply your Gmail address and 16-character App Password.',
    };
  }
  try {
    await transporter.verify();
    return { success: true };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || 'SMTP Authentication failed. Please check your App Password.',
    };
  }
}

/**
 * Initialize Nodemailer transporter with Gmail App Password or OAuth2
 */
export function initializeEmailService(config?: Partial<EmailConfig>): nodemailer.Transporter | null {
  const saved = loadSavedEmailConfig();

  const gmailAddress = config?.gmailAddress || process.env.GMAIL_ADDRESS || saved.gmailAddress || 'aondoaversimeon2@gmail.com';
  const appPassword = config?.appPassword || process.env.GMAIL_APP_PASSWORD || saved.appPassword;
  const clientId = config?.clientId || process.env.GMAIL_CLIENT_ID || saved.clientId;
  const clientSecret = config?.clientSecret || process.env.GMAIL_CLIENT_SECRET || saved.clientSecret;
  const refreshToken = config?.refreshToken || process.env.GMAIL_REFRESH_TOKEN || saved.refreshToken;

  currentConfig = {
    gmailAddress,
    appPassword,
    clientId,
    clientSecret,
    refreshToken,
  };

  // Option 1: App Password (easiest & most reliable for personal Gmail accounts)
  if (appPassword && appPassword.trim() && !appPassword.includes('YOUR_')) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailAddress,
        pass: appPassword.trim().replace(/\s+/g, ''), // Strip spaces from Google 16-char password
      },
    });
    console.log('✅ Email service initialized with Gmail App Password for:', gmailAddress);
    return transporter;
  }

  // Option 2: OAuth2
  if (
    clientId && clientSecret && refreshToken &&
    !clientId.includes('YOUR_') &&
    !refreshToken.includes('YOUR_')
  ) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        type: 'OAuth2',
        user: gmailAddress,
        clientId,
        clientSecret,
        refreshToken,
      },
    });
    console.log('✅ Email service initialized with Gmail OAuth2 for:', gmailAddress);
    return transporter;
  }

  // Not yet configured with live secrets
  console.log('ℹ️ Email service running in simulation mode (real Gmail credentials pending in Settings)');
  return null;
}

/**
 * Send a single email (with live or simulation fallback)
 */
export async function sendEmail(options: EmailOptions): Promise<EmailSendResult> {
  const fromAddress = process.env.GMAIL_ADDRESS || currentConfig?.gmailAddress || 'coach.simeon@gmail.com';
  const toRecipient = Array.isArray(options.to) ? options.to.join(', ') : options.to;

  // If real transporter is active, send live
  if (!transporter) {
    initializeEmailService();
  }

  if (transporter && isEmailConfigured()) {
    try {
      const info = await transporter.sendMail({
        from: `Coach Simeon • Simeon Fitness Pro <${fromAddress}>`,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text || options.html.replace(/<[^>]*>/g, ''),
        headers: {
          'X-Mailer': 'Simeon Fitness Pro',
          'X-Service': 'Fitness Tips Broadcaster',
        },
      });

      console.log('✅ Real email sent successfully to:', toRecipient, 'MessageId:', info.messageId);
      return {
        success: true,
        messageId: info.messageId,
        recipient: toRecipient,
        simulated: false,
      };
    } catch (err: any) {
      console.error('❌ Real email delivery error to', toRecipient, ':', err.message);
      return {
        success: false,
        error: err.message || 'Failed to deliver live email',
        recipient: toRecipient,
      };
    }
  }

  // Simulation mode (credentials not yet provided in .env/Secrets)
  console.log(`📨 [SIMULATED EMAIL DISPATCH] To: ${toRecipient} | Subject: ${options.subject}`);
  return {
    success: true,
    messageId: `sim_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    recipient: toRecipient,
    simulated: true,
  };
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

/**
 * Build HTML email template for new member welcome
 */
export function buildWelcomeEmail(
  memberName: string,
  fitnessGoal: string,
  fitnessLevel: string,
  coachWelcomeNote: string,
  quickActionStarter: string
): string {
  const goalLabel = {
    fat_loss: '🔥 Fat Loss & Flat Belly Definition',
    muscle_gain: '💪 Muscle Hypertrophy & Athletic Power',
    stamina: '⚡ Stamina, Speed & Cardio Conditioning',
    general_health: '❤️ Daily Vitality & Longevity',
  }[fitnessGoal] || fitnessGoal;

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Coach Simeon's Squad!</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          color: #0f172a;
          background-color: #f8fafc;
          margin: 0;
          padding: 0;
        }
        .wrapper {
          max-width: 620px;
          margin: 20px auto;
          background-color: #ffffff;
          border-radius: 18px;
          overflow: hidden;
          border: 1px solid #fed7aa;
          box-shadow: 0 10px 25px -5px rgba(234, 88, 12, 0.15);
        }
        .hero {
          background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%);
          color: white;
          padding: 36px 28px;
          text-align: center;
        }
        .hero h1 {
          margin: 0;
          font-size: 26px;
          font-weight: 900;
          letter-spacing: -0.5px;
        }
        .hero p {
          margin: 8px 0 0;
          font-size: 14px;
          color: #ffedd5;
        }
        .body-card {
          padding: 32px 28px;
        }
        .badge {
          display: inline-block;
          background-color: #ffedd5;
          color: #c2410c;
          font-weight: 700;
          font-size: 12px;
          padding: 4px 12px;
          border-radius: 20px;
          margin-bottom: 16px;
        }
        .greeting {
          font-size: 22px;
          font-weight: 900;
          color: #1e293b;
          margin-bottom: 12px;
        }
        .stats-table {
          width: 100%;
          border-collapse: collapse;
          margin: 20px 0;
          background-color: #fff7ed;
          border-radius: 12px;
          overflow: hidden;
        }
        .stats-table td {
          padding: 12px 16px;
          font-size: 13px;
          border-bottom: 1px solid #ffedd5;
        }
        .stats-table td:first-child {
          font-weight: 700;
          color: #9a3412;
          width: 35%;
        }
        .coach-box {
          background-color: #f0fdf4;
          border-left: 4px solid #16a34a;
          padding: 18px;
          border-radius: 8px;
          margin: 20px 0;
          font-size: 14px;
          line-height: 1.6;
        }
        .starter-box {
          background-color: #fefce8;
          border-left: 4px solid #eab308;
          padding: 18px;
          border-radius: 8px;
          margin: 20px 0;
          font-size: 14px;
          font-weight: 600;
        }
        .cta-btn {
          display: block;
          background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%);
          color: white;
          text-align: center;
          padding: 14px 24px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 800;
          font-size: 15px;
          margin: 24px 0 12px;
        }
        .footer {
          background-color: #f8fafc;
          padding: 20px 28px;
          text-align: center;
          font-size: 12px;
          color: #64748b;
          border-top: 1px solid #e2e8f0;
        }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="hero">
          <h1>🇳🇬 SIMEON FITNESS PRO</h1>
          <p>Under Armour Brand Ambassador & Fitness Coach</p>
        </div>
        <div class="body-card">
          <span class="badge">⚡ OFFICIAL SQUAD MEMBER PASS</span>
          <div class="greeting">Ẹ Káàbọ̀ to the Squad, ${memberName}! 🔥</div>
          <p style="color: #475569; font-size: 14px;">
            Your athlete profile is officially activated on Coach Simeon's training platform. Coach Simeon has locked in your personal regimen.
          </p>

          <table class="stats-table">
            <tr>
              <td>Athlete Name</td>
              <td><strong>${memberName}</strong></td>
            </tr>
            <tr>
              <td>Selected Goal</td>
              <td><strong>${goalLabel}</strong></td>
            </tr>
            <tr>
              <td>Current Level</td>
              <td><strong>${fitnessLevel}</strong></td>
            </tr>
            <tr>
              <td>Coach Access</td>
              <td><strong>Direct AI Coaching + Daily Squad Tips</strong></td>
            </tr>
          </table>

          <div class="coach-box">
            <strong style="color: #15803d; font-size: 14px;">💬 Message from Coach Simeon:</strong><br>
            ${coachWelcomeNote}
          </div>

          <div class="starter-box">
            <strong style="color: #854d0e;">🎯 Day 1 Action Challenge:</strong><br>
            ${quickActionStarter}
          </div>

          <a href="https://simeonfitness.ai.studio/" class="cta-btn">🚀 Open Your Simeon Fitness Dashboard</a>
        </div>
        <div class="footer">
          <p><strong>Coach Simeon Fitness Pro</strong> • Lagos / Abuja / Worldwide</p>
          <p>You received this email because you registered on the Simeon Fitness app.</p>
          <p>© ${new Date().getFullYear()} Simeon Fitness Pro. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Build HTML notification email to Coach Simeon / Admin upon verified payment completion
 */
export function buildPaymentVerifiedAdminEmail(details: {
  customerName: string;
  customerPhone?: string;
  customerEmail?: string;
  planOrItem: string;
  amountNaira: number;
  paymentMethod: string;
  referenceId: string;
  verifiedAt: string;
  opayAccountUsed: string;
}): string {
  const formattedAmount = details.amountNaira.toLocaleString();
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #0f172a; margin: 0; padding: 20px; color: #334155; }
        .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 24px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.3); border: 2px solid #ea580c; }
        .header { background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%); color: #ffffff; padding: 32px 24px; text-align: center; }
        .header h1 { margin: 0; font-size: 24px; font-weight: 900; letter-spacing: -0.5px; }
        .header p { margin: 8px 0 0; font-size: 13px; font-weight: 700; opacity: 0.95; }
        .content { padding: 32px 24px; }
        .status-badge { display: inline-block; background: #ecfdf5; color: #047857; border: 1px solid #6ee7b7; padding: 6px 14px; border-radius: 999px; font-size: 12px; font-weight: 800; text-transform: uppercase; margin-bottom: 20px; }
        .amount-box { background: #fff7ed; border: 2px solid #fdba74; border-radius: 16px; padding: 20px; text-align: center; margin-bottom: 24px; }
        .amount-label { font-size: 12px; font-weight: 800; color: #9a3412; text-transform: uppercase; letter-spacing: 0.5px; }
        .amount-val { font-size: 36px; font-weight: 900; color: #c2410c; margin-top: 4px; font-family: monospace; }
        .table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 13px; }
        .table tr td { padding: 12px 8px; border-bottom: 1px solid #f1f5f9; }
        .table tr td:first-child { font-weight: 700; color: #64748b; width: 40%; }
        .table tr td:last-child { font-weight: 800; color: #0f172a; }
        .opay-box { background: #0f172a; color: #ffffff; border-radius: 16px; padding: 16px; margin-bottom: 24px; }
        .opay-title { color: #fb923c; font-size: 12px; font-weight: 800; text-transform: uppercase; margin-bottom: 6px; }
        .opay-detail { font-family: monospace; font-size: 13px; color: #f8fafc; }
        .footer { background: #f8fafc; border-top: 1px solid #e2e8f0; padding: 20px; text-align: center; font-size: 11px; color: #94a3b8; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>⚡ SIMEON FITNESS ADMIN ALERT</h1>
          <p>Verified Payment Received & Confirmed</p>
        </div>
        <div class="content">
          <div style="text-align: center;">
            <span class="status-badge">✅ Payment Verification Complete</span>
          </div>

          <div class="amount-box">
            <div class="amount-label">Verified Payment Amount</div>
            <div class="amount-val">₦${formattedAmount}</div>
          </div>

          <table class="table">
            <tr>
              <td>Athlete / Customer</td>
              <td><strong>${details.customerName}</strong></td>
            </tr>
            <tr>
              <td>Contact Phone</td>
              <td><strong>${details.customerPhone || 'Not provided'}</strong></td>
            </tr>
            <tr>
              <td>Email Address</td>
              <td><strong>${details.customerEmail || 'Not provided'}</strong></td>
            </tr>
            <tr>
              <td>Plan / Purchased Item</td>
              <td><strong>${details.planOrItem}</strong></td>
            </tr>
            <tr>
              <td>Payment Channel</td>
              <td><strong>${details.paymentMethod}</strong></td>
            </tr>
            <tr>
              <td>Reference ID</td>
              <td><span style="font-family: monospace; color: #ea580c;">${details.referenceId}</span></td>
            </tr>
            <tr>
              <td>Verified Timestamp</td>
              <td>${new Date(details.verifiedAt).toLocaleString('en-GB')}</td>
            </tr>
          </table>

          <div class="opay-box">
            <div class="opay-title">Verified OPay Credit Channel:</div>
            <div class="opay-detail">Bank: OPay (Digital Services)</div>
            <div class="opay-detail">Gateway: <strong>OPay Direct Gateway Verified</strong></div>
            <div class="opay-detail">Account Name: <strong>SIMEON SELUMUN AONDOAVER</strong></div>
          </div>

          <p style="font-size: 12px; color: #64748b; line-height: 1.5;">
            💡 The subscriber’s VIP Athlete pass has been automatically activated on the website with instant verification status. No manual receipt photos or photo generation sharing required.
          </p>
        </div>
        <div class="footer">
          <p><strong>Coach Simeon Fitness Pro Notification System</strong> • Lagos / Abuja / Worldwide</p>
          <p>Dispatched to admin address: aondoaversimeon2@gmail.com</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

