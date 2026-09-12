export interface EmailMember {
  id: string;
  name: string;
  email: string;
  subscribedToDaily: boolean;
  joinedAt: string;
}

export interface BroadcastRequest {
  subject: string;
  htmlContent: string;
  targetAudience?: 'all' | 'dailySubscribers';
  sendImmediately?: boolean;
}

export interface BroadcastResult {
  success: boolean;
  messagesSent: number;
  messagesFailed: number;
  errors: string[];
  timestamp: string;
}

export interface ScheduledEmailConfig {
  hour: number;
  minute: number;
  enabled: boolean;
}
