import schedule from 'node-schedule';
import { sendBulkEmails, buildDailyTipEmail, isEmailConfigured } from './emailService';
import fs from 'fs';
import path from 'path';

interface ScheduledMember {
  id: string;
  name: string;
  email: string;
  subscribedToDaily: boolean;
  joinedAt: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const MEMBERS_FILE = path.join(DATA_DIR, 'email_members.json');
const ATHLETES_FILE = path.join(DATA_DIR, 'registered_athletes.json');
const EMAIL_LOGS_FILE = path.join(DATA_DIR, 'email_dispatches.json');

let scheduledJob: schedule.Job | null = null;
let isSchedulerActive = false;

export interface EmailDispatchRecord {
  id: string;
  type: 'welcome' | 'daily_tip' | 'admin_broadcast' | 'test';
  subject: string;
  recipientCount: number;
  recipients: string[];
  successfulCount: number;
  failedCount: number;
  dispatchedAt: string;
  simulated: boolean;
  errors?: string[];
}

/**
 * Ensure data directory exists
 */
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

/**
 * Load email dispatch logs from file
 */
export function loadEmailDispatches(): EmailDispatchRecord[] {
  ensureDataDir();
  if (fs.existsSync(EMAIL_LOGS_FILE)) {
    try {
      const content = fs.readFileSync(EMAIL_LOGS_FILE, 'utf-8');
      return JSON.parse(content);
    } catch (e) {
      console.error('Error reading email dispatch logs:', e);
    }
  }
  return [];
}

/**
 * Save email dispatch record
 */
export function recordEmailDispatch(record: EmailDispatchRecord): void {
  ensureDataDir();
  try {
    const current = loadEmailDispatches();
    current.unshift(record);
    fs.writeFileSync(EMAIL_LOGS_FILE, JSON.stringify(current.slice(0, 100), null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving email dispatch log:', err);
  }
}

/**
 * Helper to extract valid email from contact string
 */
export function extractEmail(contact?: string): string | null {
  if (!contact) return null;
  const match = contact.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return match ? match[0].toLowerCase().trim() : null;
}

/**
 * Load email members from file AND sync from registered_athletes.json
 */
export function loadEmailMembers(): ScheduledMember[] {
  ensureDataDir();
  const membersMap = new Map<string, ScheduledMember>();

  // 1. Read existing email_members.json
  if (fs.existsSync(MEMBERS_FILE)) {
    try {
      const content = fs.readFileSync(MEMBERS_FILE, 'utf-8');
      const parsed: ScheduledMember[] = JSON.parse(content);
      parsed.forEach((m) => {
        if (m.email) membersMap.set(m.email.toLowerCase(), m);
      });
    } catch (e) {
      console.error('Error reading email members file:', e);
    }
  }

  // 2. Read registered_athletes.json to auto-enroll athletes who supplied an email
  if (fs.existsSync(ATHLETES_FILE)) {
    try {
      const content = fs.readFileSync(ATHLETES_FILE, 'utf-8');
      const athletes = JSON.parse(content);
      if (Array.isArray(athletes)) {
        athletes.forEach((ath: any) => {
          const email = extractEmail(ath.contact);
          if (email && !membersMap.has(email)) {
            membersMap.set(email, {
              id: ath.id || `ath_${Date.now()}`,
              name: ath.name || 'Simeon Squad Athlete',
              email,
              subscribedToDaily: true,
              joinedAt: ath.joinedAt || new Date().toISOString(),
            });
          }
        });
      }
    } catch (e) {
      console.error('Error reading registered athletes for email sync:', e);
    }
  }

  // 3. Ensure Coach Simeon's verified email is always enrolled on the active subscriber roster
  const coachEmails = [
    process.env.COACH_ADMIN_EMAIL,
    process.env.GMAIL_ADDRESS,
    'aondoaversimeon2@gmail.com',
    'aondoaversimeon.business@gmail.com'
  ].filter(Boolean) as string[];

  coachEmails.forEach((cEmail) => {
    const normalized = cEmail.toLowerCase().trim();
    if (!membersMap.has(normalized)) {
      membersMap.set(normalized, {
        id: `coach_${normalized.replace(/[^a-z0-9]/g, '_')}`,
        name: 'Coach Simeon (Head Coach)',
        email: normalized,
        subscribedToDaily: true,
        joinedAt: new Date().toISOString(),
      });
    }
  });

  const result = Array.from(membersMap.values());
  // Save merged state
  try {
    fs.writeFileSync(MEMBERS_FILE, JSON.stringify(result, null, 2), 'utf-8');
  } catch {}

  return result;
}

/**
 * Save email members to file
 */
export function saveEmailMembers(members: ScheduledMember[]): void {
  ensureDataDir();
  try {
    fs.writeFileSync(MEMBERS_FILE, JSON.stringify(members, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving email members:', err);
  }
}

/**
 * Add or update an email member
 */
export function addOrUpdateMember(
  memberId: string,
  name: string,
  email: string,
  subscribedToDaily: boolean = true
): ScheduledMember {
  const members = loadEmailMembers();
  const existingIndex = members.findIndex((m) => m.id === memberId || m.email === email);

  if (existingIndex >= 0) {
    members[existingIndex] = {
      ...members[existingIndex],
      name,
      email,
      subscribedToDaily,
    };
  } else {
    members.push({
      id: memberId,
      name,
      email,
      subscribedToDaily,
      joinedAt: new Date().toISOString(),
    });
  }

  saveEmailMembers(members);
  return members[existingIndex >= 0 ? existingIndex : members.length - 1];
}

/**
 * Remove a member from email list
 */
export function removeMember(email: string): boolean {
  let members = loadEmailMembers();
  const originalLength = members.length;
  members = members.filter((m) => m.email !== email);
  saveEmailMembers(members);
  return members.length < originalLength;
}

/**
 * Get all subscribed members
 */
export function getSubscribedMembers(): string[] {
  const members = loadEmailMembers();
  return members.filter((m) => m.subscribedToDaily).map((m) => m.email);
}

/**
 * Schedule daily fitness tips email
 */
export function scheduleDailyEmails(
  hour: number = 6,
  minute: number = 0,
  emailCallback: () => Promise<{ tipTitle: string; tipContent: string; actionChallenge: string; broadcastText: string }>
): schedule.Job {
  // Cancel previous job if exists
  if (scheduledJob) {
    scheduledJob.cancel();
    isSchedulerActive = false;
  }

  // Schedule at specific time every day
  scheduledJob = schedule.scheduleJob(`${minute} ${hour} * * *`, async () => {
    console.log(`\n📧 Starting scheduled daily email broadcast at ${hour}:${String(minute).padStart(2, '0')}...`);

    try {
      const members = loadEmailMembers();
      const subscribedEmails = members.filter((m) => m.subscribedToDaily).map((m) => ({ email: m.email, name: m.name }));

      if (subscribedEmails.length === 0) {
        console.log('⚠️  No subscribed members with email to send daily tips to.');
        return;
      }

      // Get today's fitness tip
      const tipData = await emailCallback();

      // Build email for each member
      const emailBodies = subscribedEmails.map((member) =>
        buildDailyTipEmail(
          member.name,
          tipData.tipTitle,
          tipData.tipContent,
          tipData.actionChallenge,
          tipData.broadcastText
        )
      );

      // Send bulk emails
      let totalSuccessful = 0;
      let totalFailed = 0;
      const errors: string[] = [];

      for (let i = 0; i < subscribedEmails.length; i++) {
        const result = await sendBulkEmails(
          [subscribedEmails[i].email],
          `🇳🇬 Simeon Fitness - Daily Tip: ${tipData.tipTitle}`,
          emailBodies[i]
        );
        totalSuccessful += result.successful;
        totalFailed += result.failed;
        if (result.errors?.length) {
          errors.push(...result.errors);
        }
      }

      // Record dispatch
      recordEmailDispatch({
        id: `disp_${Date.now()}`,
        type: 'daily_tip',
        subject: `🇳🇬 Simeon Fitness - Daily Tip: ${tipData.tipTitle}`,
        recipientCount: subscribedEmails.length,
        recipients: subscribedEmails.map((m) => m.email),
        successfulCount: totalSuccessful,
        failedCount: totalFailed,
        dispatchedAt: new Date().toISOString(),
        simulated: totalSuccessful > 0 && errors.length === 0 ? false : true,
        errors: errors.length > 0 ? errors : undefined,
      });

      console.log(`✅ Daily email broadcast complete: ${totalSuccessful} sent, ${totalFailed} failed`);
    } catch (err: any) {
      console.error('❌ Error during scheduled email broadcast:', err.message);
    }
  });

  isSchedulerActive = true;
  console.log(`✅ Daily email scheduled for ${hour}:${String(minute).padStart(2, '0')} UTC`);
  return scheduledJob;
}

/**
 * Trigger immediate broadcast to all registered members
 */
export async function broadcastDailyTipNow(
  tipData: { tipTitle: string; tipContent: string; actionChallenge: string; broadcastText: string }
): Promise<{
  success: boolean;
  totalSubscribers: number;
  sentCount: number;
  failedCount: number;
  simulated: boolean;
  recipients: string[];
}> {
  const members = loadEmailMembers();
  const targets = members.filter((m) => m.subscribedToDaily && m.email);

  if (targets.length === 0) {
    return {
      success: false,
      totalSubscribers: 0,
      sentCount: 0,
      failedCount: 0,
      simulated: false,
      recipients: [],
    };
  }

  let sent = 0;
  let failed = 0;
  const errors: string[] = [];

  for (const target of targets) {
    const html = buildDailyTipEmail(
      target.name,
      tipData.tipTitle,
      tipData.tipContent,
      tipData.actionChallenge,
      tipData.broadcastText
    );

    const result = await sendBulkEmails(
      [target.email],
      `⚡ [Simeon Squad Drop]: ${tipData.tipTitle}`,
      html
    );

    sent += result.successful;
    failed += result.failed;
    if (result.errors?.length) errors.push(...result.errors);
  }

  const simulated = !isEmailConfigured();

  recordEmailDispatch({
    id: `disp_manual_${Date.now()}`,
    type: 'daily_tip',
    subject: `⚡ [Simeon Squad Drop]: ${tipData.tipTitle}`,
    recipientCount: targets.length,
    recipients: targets.map((t) => t.email),
    successfulCount: sent,
    failedCount: failed,
    dispatchedAt: new Date().toISOString(),
    simulated,
    errors: errors.length > 0 ? errors : undefined,
  });

  return {
    success: sent > 0,
    totalSubscribers: targets.length,
    sentCount: sent,
    failedCount: failed,
    simulated,
    recipients: targets.map((t) => t.email),
  };
}

/**
 * Get scheduler status
 */
export function getSchedulerStatus() {
  let nextDate: string | null = null;
  if (scheduledJob && typeof scheduledJob.nextInvocation === 'function') {
    try {
      const d = scheduledJob.nextInvocation();
      if (d) nextDate = d.toISOString();
    } catch {}
  }

  const members = loadEmailMembers();
  const subscribed = members.filter((m) => m.subscribedToDaily);

  return {
    isActive: isSchedulerActive && scheduledJob !== null,
    nextInvocation: nextDate,
    totalSubscribers: subscribed.length,
    subscribersList: subscribed.map((s) => ({ name: s.name, email: s.email, joinedAt: s.joinedAt })),
  };
}
