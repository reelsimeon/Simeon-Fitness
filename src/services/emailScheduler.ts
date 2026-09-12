import schedule from 'node-schedule';
import { sendBulkEmails, buildDailyTipEmail } from './emailService';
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

let scheduledJob: schedule.Job | null = null;

/**
 * Ensure data directory exists
 */
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

/**
 * Load email members from file
 */
export function loadEmailMembers(): ScheduledMember[] {
  ensureDataDir();
  if (fs.existsSync(MEMBERS_FILE)) {
    try {
      const content = fs.readFileSync(MEMBERS_FILE, 'utf-8');
      return JSON.parse(content);
    } catch (e) {
      console.error('Error reading email members file:', e);
    }
  }
  return [];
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
  }

  // Schedule at specific time every day
  scheduledJob = schedule.scheduleJob(`${minute} ${hour} * * *`, async () => {
    console.log(`\n📧 Starting scheduled daily email broadcast at ${hour}:${String(minute).padStart(2, '0')}...`);

    try {
      const members = loadEmailMembers();
      const subscribedEmails = members.filter((m) => m.subscribedToDaily).map((m) => ({ email: m.email, name: m.name }));

      if (subscribedEmails.length === 0) {
        console.log('⚠️  No subscribed members to send emails to.');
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

      for (let i = 0; i < subscribedEmails.length; i++) {
        const result = await sendBulkEmails(
          [subscribedEmails[i].email],
          `🇳🇬 Simeon Fitness - Daily Tip: ${tipData.tipTitle}`,
          emailBodies[i]
        );
        totalSuccessful += result.successful;
        totalFailed += result.failed;
      }

      console.log(`✅ Daily email broadcast complete: ${totalSuccessful} sent, ${totalFailed} failed`);
    } catch (err: any) {
      console.error('❌ Error during scheduled email broadcast:', err.message);
    }
  });

  console.log(`✅ Daily email scheduled for ${hour}:${String(minute).padStart(2, '0')} UTC`);
  return scheduledJob;
}

/**
 * Get scheduler status
 */
export function getSchedulerStatus() {
  return {
    isActive: scheduledJob ? !scheduledJob.canceled : false,
    nextInvocation: scheduledJob?.nextInvocation ? scheduledJob.nextInvocation.toString() : null,
    totalSubscribers: loadEmailMembers().filter((m) => m.subscribedToDaily).length,
  };
}
