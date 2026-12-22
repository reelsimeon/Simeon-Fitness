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
let cachedSavedConfig: Partial<EmailConfig> | null = null;

function escapeHtml(value: string): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAppUrl(): string {
  const configured = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && configured.startsWith('http') && !configured.includes('MY_APP_URL')) {
    return configured;
  }
  return 'https://simeonfitness.ai.studio';
}

function cleanSecretValue(val?: string): string {
  if (!val) return '';
  return val.trim().replace(/^["']|["']$/g, '').trim();
}

function cleanAppPassword(val?: string): string {
  return cleanSecretValue(val).replace(/\s+/g, '');
}

export function isValidEmailAddress(val?: string): boolean {
  if (!val) return false;
  const cleaned = cleanSecretValue(val);
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);
}

/**
 * Load saved email config from data/email_config.json (cached in memory)
 */
export function loadSavedEmailConfig(forceRefresh = false): Partial<EmailConfig> {
  if (!forceRefresh && cachedSavedConfig) {
    return cachedSavedConfig;
  }
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(CONFIG_FILE)) {
      const content = fs.readFileSync(CONFIG_FILE, 'utf-8');
      cachedSavedConfig = JSON.parse(content);
      return cachedSavedConfig || {};
    }
  } catch (err) {
    console.error('Error loading saved email config:', err);
  }
  cachedSavedConfig = {};
  return cachedSavedConfig;
}

/**
 * Persist email config to data/email_config.json and refresh cache
 */
export function saveSavedEmailConfig(config: Partial<EmailConfig>): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const existing = loadSavedEmailConfig(true);
    const cleanedEmail = config.gmailAddress ? cleanSecretValue(config.gmailAddress).toLowerCase() : '';
    const merged: Partial<EmailConfig> = {
      ...existing,
      ...(isValidEmailAddress(cleanedEmail) ? { gmailAddress: cleanedEmail } : {}),
      ...(config.appPassword ? { appPassword: cleanAppPassword(config.appPassword) } : {}),
      ...(config.clientId ? { clientId: cleanSecretValue(config.clientId) } : {}),
      ...(config.clientSecret ? { clientSecret: cleanSecretValue(config.clientSecret) } : {}),
      ...(config.refreshToken ? { refreshToken: cleanSecretValue(config.refreshToken) } : {}),
    };
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(merged, null, 2), 'utf-8');
    cachedSavedConfig = merged;
  } catch (err) {
    console.error('Error saving email config:', err);
  }
}

export function getActiveEmailCredentials(): {
  gmailAddress: string;
  appPassword: string;
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  authType: 'app_password' | 'oauth2' | 'unconfigured';
  invalidGmailAddressSecret: boolean;
} {
  const saved = loadSavedEmailConfig();
  const rawCandidate = cleanSecretValue(currentConfig?.gmailAddress || saved.gmailAddress || process.env.GMAIL_ADDRESS);
  const hasRawEnv = Boolean(cleanSecretValue(process.env.GMAIL_ADDRESS));
  const envIsInvalid = hasRawEnv && !isValidEmailAddress(process.env.GMAIL_ADDRESS);
  const candidateIsValid = isValidEmailAddress(rawCandidate) && !rawCandidate.includes('YOUR_');

  const gmailAddress = candidateIsValid ? rawCandidate.toLowerCase() : 'aondoaversimeon2@gmail.com';
  const appPassword = cleanAppPassword(
    currentConfig?.appPassword || saved.appPassword || process.env.GMAIL_APP_PASSWORD
  );
  const clientId = cleanSecretValue(
    currentConfig?.clientId || saved.clientId || process.env.GMAIL_CLIENT_ID
  );
  const clientSecret = cleanSecretValue(
    currentConfig?.clientSecret || saved.clientSecret || process.env.GMAIL_CLIENT_SECRET
  );
  const refreshToken = cleanSecretValue(
    currentConfig?.refreshToken || saved.refreshToken || process.env.GMAIL_REFRESH_TOKEN
  );

  const hasAppPass = Boolean(appPassword && appPassword.length >= 8 && !appPassword.includes('YOUR_'));
  const hasOAuth = Boolean(
    clientId && clientSecret && refreshToken &&
    !clientId.includes('YOUR_') &&
    !clientSecret.includes('YOUR_') &&
    !refreshToken.includes('YOUR_')
  );

  return {
    gmailAddress,
    appPassword,
    clientId,
    clientSecret,
    refreshToken,
    authType: hasAppPass ? 'app_password' : (hasOAuth ? 'oauth2' : 'unconfigured'),
    invalidGmailAddressSecret: envIsInvalid && !isValidEmailAddress(saved.gmailAddress),
  };
}

/**
 * Check if real Gmail credentials are configured
 */
export function isEmailConfigured(): boolean {
  const creds = getActiveEmailCredentials();
  const hasEmail = isValidEmailAddress(creds.gmailAddress) && !creds.gmailAddress.includes('YOUR_');
  return hasEmail && creds.authType !== 'unconfigured';
}

function formatSmtpError(err: any): string {
  const msg = String(err?.message || 'SMTP Authentication failed.');
  if (msg.includes('535') || msg.includes('Username and Password not accepted') || msg.includes('Invalid login')) {
    return 'Gmail rejected the sign-in. Turn on 2-Step Verification on your Google account, generate a 16-letter App Password, and save it in Secrets as GMAIL_APP_PASSWORD.';
  }
  if (msg.includes('ECONNECTION') || msg.includes('ETIMEDOUT')) {
    return 'Could not reach Gmail SMTP server. Check network connectivity and try again.';
  }
  return msg;
}

/**
 * Verify current or supplied email transporter connection
 */
export async function verifyEmailConnection(
  overrideConfig?: Partial<EmailConfig>
): Promise<{ success: boolean; activeAccount?: string; error?: string }> {
  const creds = getActiveEmailCredentials();
  const overrideEmail = cleanSecretValue(overrideConfig?.gmailAddress).toLowerCase();
  const testEmail = overrideEmail || creds.gmailAddress;
  const testAppPass = overrideConfig?.appPassword
    ? cleanAppPassword(overrideConfig.appPassword)
    : creds.appPassword;

  let targetTransporter = transporter;
  if (overrideConfig?.gmailAddress || overrideConfig?.appPassword) {
    if (!isValidEmailAddress(testEmail) || !testAppPass || testAppPass.length < 8) {
      return {
        success: false,
        activeAccount: isValidEmailAddress(testEmail) ? testEmail : undefined,
        error: 'Enter a valid Gmail address and a 16-letter Google App Password.',
      };
    }
    targetTransporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: testEmail,
        pass: testAppPass,
      },
    });
  } else {
    if (!targetTransporter) {
      targetTransporter = initializeEmailService();
    }
    if (!targetTransporter || !isEmailConfigured()) {
      return {
        success: false,
        activeAccount: creds.gmailAddress,
        error: creds.invalidGmailAddressSecret
          ? 'The GMAIL_ADDRESS secret is not a valid email address. Set GMAIL_ADDRESS=aondoaversimeon2@gmail.com and GMAIL_APP_PASSWORD to your 16-letter App Password in Secrets.'
          : 'Gmail credentials not configured yet. Add GMAIL_ADDRESS=aondoaversimeon2@gmail.com and your 16-letter GMAIL_APP_PASSWORD in Secrets.',
      };
    }
  }

  try {
    await targetTransporter.verify();
    return { success: true, activeAccount: testEmail };
  } catch (err: any) {
    return {
      success: false,
      activeAccount: isValidEmailAddress(testEmail) ? testEmail : undefined,
      error: formatSmtpError(err),
    };
  }
}

/**
 * Initialize Nodemailer transporter with Gmail App Password or OAuth2
 */
export function initializeEmailService(config?: Partial<EmailConfig>): nodemailer.Transporter | null {
  const saved = loadSavedEmailConfig(true);

  const rawEmailCandidate = cleanSecretValue(config?.gmailAddress || saved.gmailAddress || process.env.GMAIL_ADDRESS);
  const gmailAddress = isValidEmailAddress(rawEmailCandidate) && !rawEmailCandidate.includes('YOUR_')
    ? rawEmailCandidate.toLowerCase()
    : 'aondoaversimeon2@gmail.com';
  const appPassword = cleanAppPassword(
    config?.appPassword || saved.appPassword || process.env.GMAIL_APP_PASSWORD
  );
  const clientId = cleanSecretValue(
    config?.clientId || saved.clientId || process.env.GMAIL_CLIENT_ID
  );
  const clientSecret = cleanSecretValue(
    config?.clientSecret || saved.clientSecret || process.env.GMAIL_CLIENT_SECRET
  );
  const refreshToken = cleanSecretValue(
    config?.refreshToken || saved.refreshToken || process.env.GMAIL_REFRESH_TOKEN
  );

  currentConfig = {
    gmailAddress,
    appPassword,
    clientId,
    clientSecret,
    refreshToken,
  };

  // Option 1: App Password (most reliable for personal Gmail accounts & twice-daily cron)
  if (appPassword && appPassword.length >= 8 && !appPassword.includes('YOUR_')) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      pool: true,
      maxConnections: 3,
      auth: {
        user: gmailAddress,
        pass: appPassword,
      },
    });
    console.log('✅ Email service initialized with Gmail App Password for:', gmailAddress);
    return transporter;
  }

  // Option 2: OAuth2
  if (
    clientId && clientSecret && refreshToken &&
    !clientId.includes('YOUR_') &&
    !clientSecret.includes('YOUR_') &&
    !refreshToken.includes('YOUR_')
  ) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      pool: true,
      maxConnections: 3,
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
  transporter = null;
  console.log('ℹ️ Email service running in preview mode (add valid GMAIL_ADDRESS and GMAIL_APP_PASSWORD in Secrets for live delivery)');
  return null;
}

/**
 * Send a single email (with live or preview fallback)
 */
export async function sendEmail(options: EmailOptions): Promise<EmailSendResult> {
  const creds = getActiveEmailCredentials();
  const fromAddress = creds.gmailAddress || 'aondoaversimeon2@gmail.com';
  const toRecipient = Array.isArray(options.to) ? options.to.join(', ') : options.to;

  // If real transporter is active, send live
  if (!transporter) {
    initializeEmailService();
  }

  if (transporter && isEmailConfigured()) {
    try {
      const info = await transporter.sendMail({
        from: `Simeon Fitness App <${fromAddress}>`,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text || options.html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(),
        headers: {
          'X-Mailer': 'Simeon Fitness App',
          'X-Service': 'Automated Coaching Dispatch',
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
 * Build HTML email template for twice-daily fitness tip (morning or evening edition)
 */
export function buildDailyTipEmail(
  subscriberName: string,
  tipTitle: string,
  tipContent: string,
  actionChallenge: string,
  broadcastText: string,
  session: 'morning' | 'evening' = 'morning'
): string {
  const safeName = escapeHtml(subscriberName || 'Member');
  const safeTitle = escapeHtml(tipTitle);
  const safeContent = escapeHtml(tipContent);
  const safeChallenge = escapeHtml(actionChallenge);
  const safeBroadcast = escapeHtml(broadcastText);
  const appUrl = getAppUrl();

  const isEvening = session === 'evening';
  const greeting = isEvening ? `Good evening, ${safeName}` : `Good morning, ${safeName}`;
  const editionBadge = isEvening ? 'EVENING RECOVERY &amp; MINDSET BRIEF' : 'MORNING TRAINING &amp; ENERGY BRIEF';
  const headerGradient = isEvening
    ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 65%, #334155 100%)'
    : 'linear-gradient(135deg, #0f172a 0%, #1c1917 60%, #9a3412 100%)';
  const accentColor = isEvening ? '#38bdf8' : '#f97316';
  const accentSoftBg = isEvening ? '#f0f9ff' : '#fff7ed';
  const accentBorder = isEvening ? '#0284c7' : '#ea580c';
  const challengeLabel = isEvening ? "Tonight's Recovery Action" : "Today's Action Challenge";
  const footerNote = isEvening
    ? 'You receive two coaching emails daily from Simeon Fitness App: Morning (06:00) and Evening (18:00).'
    : 'You receive two coaching emails daily from Simeon Fitness App: Morning (06:00) and Evening (18:00).';

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Simeon Fitness App — ${isEvening ? 'Evening' : 'Morning'} Coaching Tip</title>
    </head>
    <body style="margin:0;padding:24px 12px;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;line-height:1.6;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td align="center">
            <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 8px 24px rgba(15,23,42,0.08);">
              <tr>
                <td style="background:${headerGradient};padding:32px 28px;text-align:left;border-bottom:4px solid ${accentColor};">
                  <div style="font-size:11px;font-weight:800;letter-spacing:1.8px;text-transform:uppercase;color:${accentColor};margin-bottom:8px;">
                    ${editionBadge}
                  </div>
                  <h1 style="margin:0;font-size:26px;font-weight:900;letter-spacing:-0.5px;color:#ffffff;">
                    SIMEON FITNESS APP
                  </h1>
                  <p style="margin:6px 0 0;font-size:13px;color:#cbd5e1;">
                    Daily Coaching, Movement Form &amp; Discipline
                  </p>
                </td>
              </tr>

              <tr>
                <td style="padding:32px 28px;">
                  <p style="margin:0 0 6px;font-size:14px;font-weight:700;color:${accentBorder};">
                    ${greeting}
                  </p>
                  <h2 style="margin:0 0 18px;font-size:22px;font-weight:800;color:#0f172a;line-height:1.3;">
                    ${safeTitle}
                  </h2>

                  <div style="background-color:#f8fafc;border-left:4px solid ${accentBorder};border-radius:8px;padding:18px 20px;margin:0 0 18px;font-size:15px;color:#1e293b;line-height:1.65;">
                    <div style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#64748b;margin-bottom:6px;">
                      Coach's Guidance
                    </div>
                    ${safeContent}
                  </div>

                  <div style="background-color:${accentSoftBg};border:1px solid ${isEvening ? '#bae6fd' : '#fed7aa'};border-radius:10px;padding:16px 20px;margin:0 0 20px;font-size:14px;color:#0f172a;">
                    <div style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:${accentBorder};margin-bottom:6px;">
                      ${challengeLabel}
                    </div>
                    <strong>${safeChallenge}</strong>
                  </div>

                  ${safeBroadcast ? `
                  <div style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 18px;margin:0 0 24px;font-size:13px;color:#334155;white-space:pre-line;">
                    <div style="font-size:11px;font-weight:800;letter-spacing:0.8px;text-transform:uppercase;color:#64748b;margin-bottom:4px;">
                      Daily Takeaway
                    </div>
                    ${safeBroadcast}
                  </div>` : ''}

                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:8px 0 6px;">
                    <tr>
                      <td style="border-radius:10px;background-color:#0f172a;">
                        <a href="${escapeHtml(appUrl)}" style="display:inline-block;padding:13px 26px;font-size:14px;font-weight:800;color:#ffffff;text-decoration:none;letter-spacing:0.2px;">
                          Open Simeon Fitness App &rarr;
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <tr>
                <td style="background-color:#f8fafc;border-top:1px solid #e2e8f0;padding:22px 28px;text-align:center;font-size:12px;color:#64748b;">
                  <p style="margin:0 0 6px;font-weight:700;color:#334155;">Simeon Fitness App &bull; Personal Training &amp; Daily Guide</p>
                  <p style="margin:0 0 8px;">${footerNote}</p>
                  <p style="margin:0;color:#94a3b8;">&copy; ${new Date().getFullYear()} Simeon Fitness App. All rights reserved.</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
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
  const safeName = escapeHtml(subscriberName || 'Member');
  const safeSubject = escapeHtml(subject);
  const appUrl = getAppUrl();

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${safeSubject}</title>
    </head>
    <body style="margin:0;padding:24px 12px;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;line-height:1.6;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td align="center">
            <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
              <tr>
                <td style="background:#0f172a;padding:28px;border-bottom:4px solid #f97316;">
                  <div style="font-size:11px;font-weight:800;letter-spacing:1.6px;text-transform:uppercase;color:#fb923c;margin-bottom:6px;">
                    COACH UPDATE
                  </div>
                  <h1 style="margin:0;font-size:24px;font-weight:900;color:#ffffff;">SIMEON FITNESS APP</h1>
                </td>
              </tr>
              <tr>
                <td style="padding:32px 28px;">
                  <p style="margin:0 0 8px;font-size:14px;font-weight:700;color:#ea580c;">Hello, ${safeName}</p>
                  <h2 style="margin:0 0 18px;font-size:20px;font-weight:800;color:#0f172a;">${safeSubject}</h2>
                  <div style="font-size:15px;line-height:1.75;color:#334155;">${htmlContent}</div>
                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top:24px;">
                    <tr>
                      <td style="border-radius:10px;background-color:#ea580c;">
                        <a href="${escapeHtml(appUrl)}" style="display:inline-block;padding:12px 24px;font-size:14px;font-weight:800;color:#ffffff;text-decoration:none;">
                          Open Simeon Fitness App &rarr;
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style="background-color:#f8fafc;border-top:1px solid #e2e8f0;padding:18px 28px;text-align:center;font-size:12px;color:#64748b;">
                  <p style="margin:0;">&copy; ${new Date().getFullYear()} Simeon Fitness App. All rights reserved.</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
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
  const safeName = escapeHtml(memberName || 'Member');
  const safeLevel = escapeHtml(fitnessLevel || 'Beginner');
  const safeNote = escapeHtml(coachWelcomeNote);
  const safeStarter = escapeHtml(quickActionStarter);
  const appUrl = getAppUrl();

  const goalLabel = escapeHtml({
    fat_loss: 'Fat Loss & Lean Definition',
    muscle_gain: 'Muscle Strength & Hypertrophy',
    stamina: 'Stamina & Cardio Conditioning',
    general_health: 'Daily Vitality & Mobility',
  }[fitnessGoal] || fitnessGoal || 'General Fitness');

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Simeon Fitness App</title>
    </head>
    <body style="margin:0;padding:24px 12px;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;line-height:1.6;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
        <tr>
          <td align="center">
            <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 8px 24px rgba(15,23,42,0.08);">
              <tr>
                <td style="background:linear-gradient(135deg,#0f172a 0%,#1e293b 65%,#9a3412 100%);padding:38px 28px;text-align:left;border-bottom:4px solid #f97316;">
                  <div style="font-size:11px;font-weight:800;letter-spacing:1.8px;text-transform:uppercase;color:#fb923c;margin-bottom:8px;">
                    WELCOME TO YOUR TRAINING PLAN
                  </div>
                  <h1 style="margin:0;font-size:28px;font-weight:900;letter-spacing:-0.5px;color:#ffffff;">
                    SIMEON FITNESS APP
                  </h1>
                  <p style="margin:8px 0 0;font-size:14px;color:#cbd5e1;">
                    Your athlete profile is active. Let's build lasting discipline.
                  </p>
                </td>
              </tr>

              <tr>
                <td style="padding:32px 28px;">
                  <h2 style="margin:0 0 12px;font-size:22px;font-weight:800;color:#0f172a;">
                    Welcome, ${safeName}.
                  </h2>
                  <p style="margin:0 0 22px;font-size:15px;color:#334155;">
                    Thank you for registering with <strong>Simeon Fitness App</strong>. Your account is ready, and you will automatically receive concise coaching tips in your inbox <strong>twice every day</strong> &mdash; once in the morning to energize your training and once in the evening to support recovery and consistency.
                  </p>

                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin:0 0 22px;">
                    <tr>
                      <td style="padding:12px 16px;font-size:13px;font-weight:700;color:#64748b;border-bottom:1px solid #e2e8f0;width:40%;">Member Name</td>
                      <td style="padding:12px 16px;font-size:13px;font-weight:700;color:#0f172a;border-bottom:1px solid #e2e8f0;">${safeName}</td>
                    </tr>
                    <tr>
                      <td style="padding:12px 16px;font-size:13px;font-weight:700;color:#64748b;border-bottom:1px solid #e2e8f0;">Primary Goal</td>
                      <td style="padding:12px 16px;font-size:13px;font-weight:700;color:#0f172a;border-bottom:1px solid #e2e8f0;">${goalLabel}</td>
                    </tr>
                    <tr>
                      <td style="padding:12px 16px;font-size:13px;font-weight:700;color:#64748b;border-bottom:1px solid #e2e8f0;">Experience Level</td>
                      <td style="padding:12px 16px;font-size:13px;font-weight:700;color:#0f172a;border-bottom:1px solid #e2e8f0;">${safeLevel}</td>
                    </tr>
                    <tr>
                      <td style="padding:12px 16px;font-size:13px;font-weight:700;color:#64748b;">Daily Tip Schedule</td>
                      <td style="padding:12px 16px;font-size:13px;font-weight:700;color:#ea580c;">Morning (06:00) &amp; Evening (18:00)</td>
                    </tr>
                  </table>

                  <div style="background-color:#f8fafc;border-left:4px solid #0f172a;border-radius:8px;padding:16px 20px;margin:0 0 18px;font-size:14px;color:#1e293b;">
                    <div style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#64748b;margin-bottom:6px;">
                      Message from Coach Simeon
                    </div>
                    ${safeNote}
                  </div>

                  <div style="background-color:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:16px 20px;margin:0 0 24px;font-size:14px;color:#0f172a;">
                    <div style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#ea580c;margin-bottom:6px;">
                      Your Day 1 First Step
                    </div>
                    <strong>${safeStarter}</strong>
                  </div>

                  <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                    <tr>
                      <td style="border-radius:10px;background-color:#ea580c;">
                        <a href="${escapeHtml(appUrl)}" style="display:inline-block;padding:14px 28px;font-size:14px;font-weight:800;color:#ffffff;text-decoration:none;">
                          Start Training Now &rarr;
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <tr>
                <td style="background-color:#f8fafc;border-top:1px solid #e2e8f0;padding:22px 28px;text-align:center;font-size:12px;color:#64748b;">
                  <p style="margin:0 0 6px;font-weight:700;color:#334155;">Simeon Fitness App</p>
                  <p style="margin:0 0 6px;">You received this welcome email because you registered your profile on Simeon Fitness App.</p>
                  <p style="margin:0;color:#94a3b8;">&copy; ${new Date().getFullYear()} Simeon Fitness App. All rights reserved.</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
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

