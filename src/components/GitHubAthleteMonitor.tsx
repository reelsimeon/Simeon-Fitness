import { useState, useEffect, FormEvent } from 'react';
import { 
  Users, 
  CheckCircle2, 
  ExternalLink, 
  RefreshCw, 
  Send, 
  Search, 
  Filter, 
  Download, 
  BellRing, 
  Flame, 
  Sparkles, 
  GitBranch, 
  Trash2, 
  Plus, 
  ShieldAlert, 
  Lock, 
  KeyRound, 
  Unlock, 
  Calendar, 
  Volume2, 
  MessageSquare,
  Mail,
  Inbox,
  Clock,
  AlertCircle,
  Settings,
  Check,
  Key
} from 'lucide-react';
import { AthleteRegistration, MemberProfile } from '../types';
import { bluetoothAudio } from '../utils/bluetoothAudioService';
import { 
  initAuth, 
  googleSignIn, 
  logout as googleLogout, 
  getGmailProfile 
} from '../services/googleAuth';
import type { User as FirebaseUser } from 'firebase/auth';

const OWNER_EMAIL = 'aondoaversimeon2@gmail.com';
const OWNER_DEFAULT_PIN = 'simeon2026';

interface GitHubAthleteMonitorProps {
  onToast: (msg: string) => void;
  currentProfile?: MemberProfile | null;
}

export function GitHubAthleteMonitor({ onToast, currentProfile }: GitHubAthleteMonitorProps) {
  // Owner Authentication State
  const [isOwnerVerified, setIsOwnerVerified] = useState<boolean>(() => {
    const savedPin = localStorage.getItem('simeon_owner_auth');
    if (savedPin === OWNER_DEFAULT_PIN) return true;
    if (currentProfile?.contact?.trim().toLowerCase() === OWNER_EMAIL) return true;
    return false;
  });

  const [enteredPin, setEnteredPin] = useState('');
  const [enteredEmail, setEnteredEmail] = useState('');
  const [authError, setAuthError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  // Monitor Data State
  const [athletes, setAthletes] = useState<AthleteRegistration[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGoal, setSelectedGoal] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  // GitHub status & config
  const [githubRepo, setGithubRepo] = useState('aondoaversimeon2/simeon-fitness');
  const [githubToken, setGithubToken] = useState('');
  const [hasToken, setHasToken] = useState(false);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isTestingPing, setIsTestingPing] = useState(false);
  const [isSyncingAll, setIsSyncingAll] = useState(false);
  const [lastTestResult, setLastTestResult] = useState<{ success: boolean; issueUrl?: string; issueNumber?: number; reason?: string } | null>(null);

  // Quick simulate registration
  const [simName, setSimName] = useState('');
  const [simContact, setSimContact] = useState('');
  const [simGoal, setSimGoal] = useState<'fat_loss' | 'muscle_gain' | 'stamina' | 'general_health'>('fat_loss');
  const [simLevel, setSimLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');
  const [isRegistering, setIsRegistering] = useState(false);
  const [showSimModal, setShowSimModal] = useState(false);

  // AI Daily Squad Tips Dispatch
  const [squadTips, setSquadTips] = useState<any[]>([]);
  const [isDispatchingTip, setIsDispatchingTip] = useState(false);
  const [selectedTipCategory, setSelectedTipCategory] = useState<'morning_energy' | 'fat_loss' | 'strength' | 'recovery'>('morning_energy');

  // Email Automation System State
  const [emailStatus, setEmailStatus] = useState<any>(null);
  const [isSendingTestEmail, setIsSendingTestEmail] = useState(false);
  const [isBroadcastingEmail, setIsBroadcastingEmail] = useState(false);
  const [isSyncingEmail, setIsSyncingEmail] = useState(false);
  const [testEmailAddress, setTestEmailAddress] = useState(OWNER_EMAIL);
  const [showEmailConfigModal, setShowEmailConfigModal] = useState(false);

  // Live Gmail Configuration State
  const [configGmail, setConfigGmail] = useState(OWNER_EMAIL);
  const [configAppPassword, setConfigAppPassword] = useState('');
  const [isSavingEmailConfig, setIsSavingEmailConfig] = useState(false);
  const [isVerifyingSmtp, setIsVerifyingSmtp] = useState(false);
  const [emailConfigMsg, setEmailConfigMsg] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  // Google OAuth & Live Gmail State
  const [googleUser, setGoogleUser] = useState<FirebaseUser | null>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [isGoogleSigningIn, setIsGoogleSigningIn] = useState(false);
  const [gmailProfile, setGmailProfile] = useState<{ emailAddress?: string; messagesTotal?: number } | null>(null);
  const [showGmailConfirmModal, setShowGmailConfirmModal] = useState(false);
  const [pendingGmailPayload, setPendingGmailPayload] = useState<{
    tipTitle: string;
    tipContent: string;
    actionChallenge: string;
    broadcastText: string;
    recipients: string[];
  } | null>(null);
  const [isDeliveringViaGmail, setIsDeliveringViaGmail] = useState(false);

  // Initialize Firebase Auth listener for Google OAuth token
  useEffect(() => {
    const unsubscribe = initAuth(
      async (user, token) => {
        setGoogleUser(user);
        setGoogleToken(token);
        if (token) {
          try {
            const prof = await getGmailProfile(token);
            setGmailProfile(prof);
          } catch (e) {
            console.warn('Gmail profile notice:', e);
          }
        }
      },
      () => {
        setGoogleUser(null);
        setGoogleToken(null);
        setGmailProfile(null);
      }
    );
    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  // Helper for owner auth headers
  const getOwnerHeaders = () => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'x-owner-auth': enteredPin || localStorage.getItem('simeon_owner_auth') || OWNER_DEFAULT_PIN,
      'x-owner-email': enteredEmail || currentProfile?.contact || OWNER_EMAIL
    };
    if (googleToken) {
      headers['Authorization'] = `Bearer ${googleToken}`;
      headers['x-gmail-token'] = googleToken;
    }
    return headers;
  };

  // Google Sign-In with Gmail Scope
  const handleConnectGmail = async () => {
    setIsGoogleSigningIn(true);
    try {
      const res = await googleSignIn();
      if (res) {
        setGoogleUser(res.user);
        setGoogleToken(res.accessToken);
        onToast(`✅ Connected to live Gmail as ${res.user.email}!`);
        try {
          const prof = await getGmailProfile(res.accessToken);
          setGmailProfile(prof);
        } catch (e) {
          console.warn('Gmail profile notice:', e);
        }
        loadData();
      }
    } catch (err: any) {
      console.error('Google Sign-in failed:', err);
      onToast(`Sign in error: ${err.message || 'Failed to authenticate with Google'}`);
    } finally {
      setIsGoogleSigningIn(false);
    }
  };

  // Google Sign-Out
  const handleDisconnectGmail = async () => {
    try {
      await googleLogout();
      setGoogleUser(null);
      setGoogleToken(null);
      setGmailProfile(null);
      onToast('Signed out of Gmail.');
    } catch (err: any) {
      onToast(`Sign out error: ${err.message}`);
    }
  };

  // Prompt explicit confirmation before sending emails on user's behalf
  const handlePromptLiveGmailBroadcast = (customTip?: any) => {
    const activeTip = customTip || squadTips[0];
    const subscribers = emailStatus?.subscribers?.map(s => s.email) || [];
    
    setPendingGmailPayload({
      tipTitle: activeTip?.topic || activeTip?.title || "Core Biomechanics & Nigerian Nutrition",
      tipContent: activeTip?.body || activeTip?.workoutTip || "3-second negative descent on every rep.",
      actionChallenge: activeTip?.actionChallenge || "Drink 3.0L water and log 50 squats.",
      broadcastText: activeTip?.broadcastReadyText || `🇳🇬 Coach Simeon Squad Drop: ${activeTip?.topic || "Core Drop"}`,
      recipients: subscribers
    });
    setShowGmailConfirmModal(true);
  };

  // Execute confirmed Gmail delivery via Gmail API
  const handleConfirmLiveGmailBroadcast = async () => {
    if (!googleToken) {
      onToast('Please connect your Gmail account first.');
      return;
    }
    setIsDeliveringViaGmail(true);
    try {
      const payload = pendingGmailPayload || {
        tipTitle: squadTips[0]?.topic || "Core Precision & Biomechanics",
        tipContent: squadTips[0]?.body || "3-second negative descent on every rep.",
        actionChallenge: squadTips[0]?.actionChallenge || "Drink 3.0L water and log 50 squats.",
        broadcastText: squadTips[0]?.broadcastReadyText || "Coach Simeon Daily Drop",
        recipients: emailStatus?.subscribers?.map(s => s.email) || []
      };

      const res = await fetch('/api/email/deliver-gmail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${googleToken}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (data.success) {
        onToast(`🚀 Dispatched to ${data.sentCount} subscriber inboxes live via Gmail!`);
        setShowGmailConfirmModal(false);
        setPendingGmailPayload(null);
        loadData();
      } else {
        onToast(`Gmail delivery notice: ${data.error || 'Check permissions'}`);
      }
    } catch (err: any) {
      onToast(`Delivery failed: ${err.message}`);
    } finally {
      setIsDeliveringViaGmail(false);
    }
  };

  // Verify owner credentials
  const handleVerifyOwner = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    setIsVerifying(true);
    setAuthError('');

    try {
      const res = await fetch('/api/owner/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pin: enteredPin.trim() || OWNER_DEFAULT_PIN,
          email: enteredEmail.trim() || currentProfile?.contact || OWNER_EMAIL
        })
      });

      const data = await res.json();
      if (data.success) {
        setIsOwnerVerified(true);
        localStorage.setItem('simeon_owner_auth', enteredPin.trim() || OWNER_DEFAULT_PIN);
        onToast('Owner verified! Welcome back, Coach Simeon.');
      } else {
        setAuthError(data.error || 'Access denied. Incorrect security credentials.');
      }
    } catch {
      setAuthError('Error verifying credentials with security server.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleOwnerSignOut = () => {
    localStorage.removeItem('simeon_owner_auth');
    setIsOwnerVerified(false);
    setEnteredPin('');
    onToast('GitHub Monitor locked.');
  };

  // Fetch athletes, github status, AI squad tips, and email status
  const loadData = async () => {
    if (!isOwnerVerified) return;
    setIsLoading(true);
    try {
      const [athletesRes, ghRes, tipsRes, emailRes, emailConfigRes] = await Promise.all([
        fetch('/api/athletes', { headers: getOwnerHeaders() }),
        fetch('/api/github/status', { headers: getOwnerHeaders() }),
        fetch('/api/ai/squad-daily-tips', { headers: getOwnerHeaders() }),
        fetch('/api/email/status', { headers: getOwnerHeaders() }),
        fetch('/api/email/config', { headers: getOwnerHeaders() }).catch(() => null)
      ]);

      if (athletesRes.ok) {
        const athletesData = await athletesRes.json();
        setAthletes(athletesData.athletes || []);
      }

      if (ghRes.ok) {
        const ghData = await ghRes.json();
        setGithubRepo(ghData.repo || 'aondoaversimeon2/simeon-fitness');
        setHasToken(ghData.hasToken);
      }

      if (tipsRes.ok) {
        const tipsData = await tipsRes.json();
        const rawTips = tipsData.tips || tipsData.history || [];
        const safeTips = Array.isArray(rawTips) ? rawTips.map((tip: any) => ({
          ...tip,
          id: tip.id || `tip_${Date.now()}_${Math.random()}`,
          title: tip.title || tip.topic || 'Simeon Squad Daily Drop',
          topic: tip.topic || tip.title || 'Simeon Squad Daily Drop',
          category: tip.category || 'morning_energy',
          body: tip.body || (tip.workoutTip ? `${tip.workoutTip} • ${tip.nutritionSwap || ''}` : 'Simeon workout & nutrition guidance'),
          timestamp: tip.timestamp || tip.dispatchedAt || tip.date || new Date().toISOString()
        })) : [];
        setSquadTips(safeTips);
      }

      if (emailRes.ok) {
        const emailData = await emailRes.json();
        setEmailStatus(emailData);
        if (emailData?.gmailAddress) {
          setConfigGmail(emailData.gmailAddress);
        }
      }

      if (emailConfigRes && emailConfigRes.ok) {
        const cfg = await emailConfigRes.json();
        if (cfg.activeEmail) {
          setConfigGmail(cfg.activeEmail);
        }
      }
    } catch (err) {
      console.error('Error loading athlete monitoring data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Send test email
  const handleSendTestEmail = async () => {
    setIsSendingTestEmail(true);
    try {
      const res = await fetch('/api/email/test', {
        method: 'POST',
        headers: getOwnerHeaders(),
        body: JSON.stringify({ targetEmail: testEmailAddress })
      });
      const data = await res.json();
      if (data.success) {
        onToast(`✅ Test email sent to ${data.recipient}! (${data.simulated ? 'Preview mode' : 'Live delivered'})`);
        loadData();
      } else {
        onToast(`Email error: ${data.error || 'Failed to dispatch'}`);
      }
    } catch {
      onToast('Failed to contact email service endpoint');
    } finally {
      setIsSendingTestEmail(false);
    }
  };

  // Broadcast tip via email to all registered squad members
  const handleBroadcastEmailNow = async () => {
    setIsBroadcastingEmail(true);
    try {
      const res = await fetch('/api/email/broadcast', {
        method: 'POST',
        headers: getOwnerHeaders(),
        body: JSON.stringify({})
      });
      const data = await res.json();
      if (data.success && data.sentCount > 0) {
        onToast(`✉️ Broadcast sent to ${data.sentCount} squad members! (${data.simulated ? 'Simulated' : 'Live'})`);
        loadData();
      } else {
        onToast(data.totalSubscribers === 0 ? 'No registered members with email found yet' : 'Email broadcast failed');
      }
    } catch {
      onToast('Failed to trigger bulk email broadcast');
    } finally {
      setIsBroadcastingEmail(false);
    }
  };

  // Force sync registered athletes into email members list
  const handleSyncEmailSubscribers = async () => {
    setIsSyncingEmail(true);
    try {
      const res = await fetch('/api/email/sync', {
        method: 'POST',
        headers: getOwnerHeaders()
      });
      const data = await res.json();
      if (data.success) {
        onToast(`Synced ${data.totalSubscribers} registered athletes to email broadcaster!`);
        loadData();
      }
    } catch {
      onToast('Failed to sync subscribers');
    } finally {
      setIsSyncingEmail(false);
    }
  };

  // Save live Gmail App Password configuration
  const handleSaveEmailConfig = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!configGmail.trim()) {
      onToast('Please enter your Gmail address');
      return;
    }
    setIsSavingEmailConfig(true);
    setEmailConfigMsg(null);
    try {
      const res = await fetch('/api/email/config', {
        method: 'POST',
        headers: getOwnerHeaders(),
        body: JSON.stringify({
          gmailAddress: configGmail.trim(),
          appPassword: configAppPassword.trim()
        })
      });
      const data = await res.json();
      if (data.success) {
        setEmailConfigMsg({ type: 'success', text: data.message || 'Gmail credentials saved successfully!' });
        onToast('Gmail setup saved!');
        loadData();
      } else {
        setEmailConfigMsg({ type: 'error', text: data.error || 'Failed to save email credentials.' });
      }
    } catch (err: any) {
      setEmailConfigMsg({ type: 'error', text: err.message || 'Network error saving email credentials.' });
    } finally {
      setIsSavingEmailConfig(false);
    }
  };

  // Live test verification of Gmail SMTP credentials
  const handleVerifySmtpConnection = async () => {
    setIsVerifyingSmtp(true);
    setEmailConfigMsg({ type: 'info', text: 'Connecting to Google SMTP gateway...' });
    try {
      const res = await fetch('/api/email/verify', {
        method: 'POST',
        headers: getOwnerHeaders(),
        body: JSON.stringify({
          gmailAddress: configGmail.trim() || undefined,
          appPassword: configAppPassword.trim() || undefined
        })
      });
      const data = await res.json();
      if (data.success) {
        setEmailConfigMsg({ type: 'success', text: `SMTP Connected! Live delivery ready via ${data.activeAccount || configGmail.trim() || OWNER_EMAIL}` });
        onToast(`SMTP Verified for ${data.activeAccount || configGmail.trim() || OWNER_EMAIL}!`);
        loadData();
      } else {
        setEmailConfigMsg({ type: 'error', text: `${data.message || data.error || 'Could not verify Gmail SMTP connection.'}` });
      }
    } catch (err: any) {
      setEmailConfigMsg({ type: 'error', text: `✕ Connection error: ${err.message}` });
    } finally {
      setIsVerifyingSmtp(false);
    }
  };

  useEffect(() => {
    if (isOwnerVerified) {
      loadData();
    }
  }, [isOwnerVerified]);

  // Test connection to GitHub
  const handleTestPing = async () => {
    setIsTestingPing(true);
    setLastTestResult(null);
    try {
      const res = await fetch('/api/github/test-ping', {
        method: 'POST',
        headers: getOwnerHeaders(),
        body: JSON.stringify({
          customNote: `Live test ping from Coach Simeon's owner monitoring station`
        })
      });

      const data = await res.json();
      setLastTestResult(data);

      if (data.success) {
        onToast(`GitHub Alert dispatched! Issue #${data.issueNumber} created.`);
      } else {
        onToast(data.reason || 'GitHub ping failed. Check your token and repo.');
      }
    } catch (err: any) {
      setLastTestResult({ success: false, reason: err.message });
      onToast('Error contacting server');
    } finally {
      setIsTestingPing(false);
    }
  };

  // Save runtime GitHub config
  const handleSaveConfig = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/github/config', {
        method: 'POST',
        headers: getOwnerHeaders(),
        body: JSON.stringify({
          repo: githubRepo,
          token: githubToken
        })
      });

      const data = await res.json();
      if (data.success) {
        setHasToken(data.hasToken);
        setIsConfigOpen(false);
        onToast('GitHub configuration updated!');
      } else {
        onToast(data.error || 'Failed to save configuration');
      }
    } catch {
      onToast('Failed to save GitHub configuration');
    }
  };

  // Sync all unsynced athletes
  const handleSyncAll = async () => {
    setIsSyncingAll(true);
    try {
      const res = await fetch('/api/github/sync-all', {
        method: 'POST',
        headers: getOwnerHeaders()
      });
      const data = await res.json();
      if (data.success) {
        onToast(`Successfully synced ${data.syncedCount} athletes to GitHub!`);
        loadData();
      } else {
        onToast(data.reason || 'Sync failed');
      }
    } catch {
      onToast('Failed to trigger bulk sync');
    } finally {
      setIsSyncingAll(false);
    }
  };

  // Delete athlete
  const handleDeleteAthlete = async (id: string, name: string) => {
    if (!confirm(`Remove ${name} from the monitor list?`)) return;
    try {
      const res = await fetch(`/api/athletes/${id}`, {
        method: 'DELETE',
        headers: getOwnerHeaders()
      });
      if (res.ok) {
        setAthletes(prev => prev.filter(a => a.id !== id));
        onToast(`Removed ${name}`);
      }
    } catch {
      onToast('Failed to delete athlete');
    }
  };

  // Simulate new registration
  const handleSimulateRegister = async (e: FormEvent) => {
    e.preventDefault();
    if (!simName.trim()) return;

    setIsRegistering(true);
    try {
      const res = await fetch('/api/athletes/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: simName.trim(),
          contact: simContact.trim() || undefined,
          fitnessGoal: simGoal,
          fitnessLevel: simLevel,
          notes: `Simulated registration to test GitHub live notification alert and AI welcome.`
        })
      });

      const data = await res.json();
      if (data.success) {
        onToast(`Athlete ${data.athlete.name} registered and synced!`);
        setShowSimModal(false);
        setSimName('');
        setSimContact('');
        loadData();
      } else {
        onToast(data.error || 'Registration failed');
      }
    } catch {
      onToast('Registration failed');
    } finally {
      setIsRegistering(false);
    }
  };

  // Dispatch AI Squad Daily Tip
  const handleDispatchDailyTip = async () => {
    setIsDispatchingTip(true);
    try {
      const res = await fetch('/api/ai/squad-daily-tip', {
        method: 'POST',
        headers: getOwnerHeaders(),
        body: JSON.stringify({ category: selectedTipCategory, forceRefresh: true })
      });

      const data = await res.json();
      if (data.success && data.tip) {
        // Defensively build safe tip object with full fallbacks so rendering never crashes
        const safeTip = {
          ...data.tip,
          id: data.tip.id || `tip_${Date.now()}`,
          title: data.tip.title || data.tip.topic || 'Simeon Squad Daily Drop',
          topic: data.tip.topic || data.tip.title || 'Simeon Squad Daily Drop',
          category: data.tip.category || selectedTipCategory || 'morning_energy',
          body: data.tip.body || (data.tip.workoutTip ? `${data.tip.workoutTip} • ${data.tip.nutritionSwap || ''}` : 'Simeon workout & nutrition guidance'),
          timestamp: data.tip.timestamp || data.tip.dispatchedAt || data.tip.date || new Date().toISOString()
        };

        setSquadTips(prev => [safeTip, ...(Array.isArray(prev) ? prev : [])]);
        
        const broadcastCount = data.emailBroadcast?.sentCount || data.recipientsCount || 0;
        const isSimulated = data.emailBroadcast?.simulated;
        
        if (isSimulated) {
          onToast(`AI Squad Tip "${safeTip.title}" dispatched! (Simulated to ${broadcastCount} members)`);
        } else {
          onToast(`AI Squad Tip "${safeTip.title}" delivered live to ${broadcastCount} member inboxes!`);
        }

        try {
          bluetoothAudio.speakInEyewear(`Simeon Squad Daily Tip: ${safeTip.title}. ${safeTip.body}`);
        } catch (audioErr) {
          console.warn('Eyewear speech audio notice:', audioErr);
        }

        // Refresh stats & dispatch logs
        loadData();
      } else {
        onToast(data.error || 'Failed to generate AI daily tip');
      }
    } catch (err: any) {
      console.error('Error dispatching AI daily tip:', err);
      onToast('Error dispatching AI daily tip: ' + (err?.message || 'Network error'));
    } finally {
      setIsDispatchingTip(false);
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    if (athletes.length === 0) {
      onToast('No athletes to export');
      return;
    }

    const headers = ['ID', 'Name', 'Contact', 'Fitness Goal', 'Fitness Level', 'Registration Date', 'GitHub Synced', 'GitHub Issue URL'];
    const rows = athletes.map(a => [
      a.id,
      `"${a.name}"`,
      `"${a.contact || 'N/A'}"`,
      a.fitnessGoal,
      a.fitnessLevel,
      `"${new Date(a.joinedAt).toLocaleString()}"`,
      a.syncedToGithub ? 'YES' : 'NO',
      `"${a.githubIssueUrl || 'N/A'}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `simeon_fitness_athletes_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onToast('Athlete roster downloaded as CSV!');
  };

  // Filter athletes
  const filteredAthletes = athletes.filter(a => {
    const matchesSearch = 
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (a.contact && a.contact.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesGoal = selectedGoal === 'all' || a.fitnessGoal === selectedGoal;
    const matchesLevel = selectedLevel === 'all' || a.fitnessLevel === selectedLevel;
    return matchesSearch && matchesGoal && matchesLevel;
  });

  const syncedCount = athletes.filter(a => a.syncedToGithub).length;

  // =========================================================================
  // IF NOT VERIFIED AS OWNER: RENDER OWNER-ONLY ACCESS RESTRICTION GATE
  // =========================================================================
  if (!isOwnerVerified) {
    return (
      <div className="max-w-xl mx-auto py-10 px-4 space-y-6 animate-fade-in">
        <div className="p-8 rounded-3xl bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white border border-orange-500/40 shadow-2xl space-y-6 text-center">
          
          <div className="w-16 h-16 mx-auto rounded-3xl bg-orange-500/20 border border-orange-500/50 flex items-center justify-center text-orange-400 shadow-lg shadow-orange-500/20">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 inline-block">
              Strictly Restricted Access
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Owner-Only GitHub & Squad Hub
            </h2>
            <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
              This athlete roster, repository webhook integration, and AI automated dispatch center are private and strictly accessible by the app owner:
            </p>
            <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-orange-300 font-mono text-xs font-bold inline-block">
              {OWNER_EMAIL}
            </div>
          </div>

          {authError && (
            <div className="p-3 rounded-2xl bg-rose-950/70 border border-rose-600 text-rose-200 text-xs font-medium flex items-center space-x-2 text-left">
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          {/* Quick 1-Click Verification if Profile Matches Owner Email */}
          {currentProfile?.contact?.trim().toLowerCase() === OWNER_EMAIL && (
            <div className="p-4 rounded-2xl bg-orange-500/15 border border-orange-500/40 text-left space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-orange-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Detected Coach Simeon Profile</span>
              </div>
              <p className="text-xs text-slate-300">
                You are currently logged in as Coach Simeon ({OWNER_EMAIL}).
              </p>
              <button
                onClick={() => handleVerifyOwner()}
                className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer"
              >
                1-Click Owner Unlock
              </button>
            </div>
          )}

          {/* Owner PIN Passcode Authentication Form */}
          <form onSubmit={handleVerifyOwner} className="space-y-4 text-left">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1 uppercase tracking-wider flex items-center">
                <KeyRound className="w-3.5 h-3.5 mr-1.5 text-orange-400" />
                Coach Simeon Security PIN
              </label>
              <input
                type="password"
                value={enteredPin}
                onChange={(e) => setEnteredPin(e.target.value)}
                placeholder="Enter owner PIN (Default: simeon2026)"
                className="w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/20 text-white font-mono placeholder:text-slate-500 focus:outline-hidden focus:border-orange-500 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-all shadow-lg active:scale-98 cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <Unlock className="w-4 h-4" />
              <span>{isVerifying ? "Verifying Authority..." : "Unlock GitHub Athlete Monitor"}</span>
            </button>
          </form>

          <p className="text-[11px] text-slate-500">
            Protected by Simeon Fitness Owner Gatekeeper Protocol • 2026
          </p>
        </div>
      </div>
    );
  }

  // =========================================================================
  // AUTHENTICATED: FULL GITHUB ATHLETE MONITOR & AI NOTIFICATION DISPATCH CENTER
  // =========================================================================
  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Banner / Coach Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-orange-950 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-orange-500/40">
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-orange-500/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2 flex-wrap">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-emerald-500 text-slate-950 uppercase tracking-wider shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                Coach Simeon Verified Owner
              </span>
              <span className="text-xs font-bold text-orange-300">
                {OWNER_EMAIL}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              Athlete Directory & <span className="text-orange-400">GitHub Command Center</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
              Real-time synchronization between Simeon Fitness registrations, automated AI welcome alerts, and your GitHub repository issues at <strong className="text-white">{githubRepo}</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <button
              onClick={() => setShowSimModal(true)}
              className="flex items-center justify-center space-x-2 px-4 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-orange-500/25 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Test Athlete Alert</span>
            </button>

            <button
              onClick={() => setIsConfigOpen(!isConfigOpen)}
              className="flex items-center justify-center space-x-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all cursor-pointer"
            >
              <GitBranch className="w-4 h-4 text-orange-400" />
              <span>GitHub API Settings</span>
            </button>

            <button
              onClick={handleOwnerSignOut}
              className="flex items-center justify-center space-x-1.5 px-3 py-3 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 font-bold text-xs uppercase tracking-wider border border-rose-500/30 transition-all cursor-pointer"
              title="Lock monitor screen"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-6 pt-6 border-t border-white/10">
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between text-xs text-zinc-400 font-bold mb-1">
              <span>Total Athletes</span>
              <Users className="w-4 h-4 text-orange-400" />
            </div>
            <div className="text-2xl font-black text-white">{athletes.length}</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between text-xs text-zinc-400 font-bold mb-1">
              <span>Synced to GitHub</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-emerald-400">{syncedCount}</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between text-xs text-zinc-400 font-bold mb-1">
              <span>AI Tips Broadcast</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-black text-amber-400">{squadTips.length}</div>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between text-xs text-zinc-400 font-bold mb-1">
              <span>Repo Status</span>
              <GitBranch className="w-4 h-4 text-sky-400" />
            </div>
            <div className="text-xs font-mono font-bold text-sky-400 truncate">
              {hasToken ? 'Connected' : 'Token Needed'}
            </div>
          </div>
        </div>
      </div>

      {/* AI SQUAD DAILY TIPS DISPATCH STATION */}
      <div className="p-6 rounded-3xl bg-white border border-orange-200 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-orange-100">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 flex items-center">
                <Sparkles className="w-3 h-3 mr-1 text-orange-600" />
                AI Squad Automation
              </span>
              <span className="text-xs font-bold text-slate-400">
                Automated Gemini-Powered Broadcast
              </span>
            </div>
            <h3 className="text-lg font-black text-slate-900 mt-0.5">
              Daily Fitness Tips Broadcast to Registered Squad
            </h3>
          </div>

          {/* Generate Now Button */}
          <div className="flex items-center space-x-2">
            <select
              value={selectedTipCategory}
              onChange={(e: any) => setSelectedTipCategory(e.target.value)}
              className="px-3 py-2 rounded-xl border border-orange-200 text-xs font-bold text-slate-800 bg-orange-50/40"
            >
              <option value="morning_energy">🌅 Morning Energy</option>
              <option value="fat_loss">🔥 Fat Loss / Belly Burn</option>
              <option value="strength">💪 Strength & Overload</option>
              <option value="recovery">🧘 Recovery & Sleep</option>
            </select>

            <button
              onClick={handleDispatchDailyTip}
              disabled={isDispatchingTip}
              className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer disabled:opacity-50 flex items-center space-x-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isDispatchingTip ? "Dispatching..." : "Send AI Tip Now"}</span>
            </button>

            {googleUser && (
              <button
                onClick={() => handlePromptLiveGmailBroadcast(squadTips[0])}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer flex items-center space-x-1.5"
                title="Deliver today's tip directly using Coach Simeon's verified Gmail account"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send with Gmail</span>
              </button>
            )}
          </div>
        </div>

        {/* Recent Dispatched Squad Tips Preview */}
        {squadTips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {squadTips.slice(0, 3).map((tip, idx) => (
              <div key={tip.id || `tip_${idx}`} className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/80 space-y-1.5">
                <div className="flex items-center justify-between text-[10px] font-bold text-orange-800">
                  <span className="uppercase">{(tip.category || 'morning_energy').replace(/_/g, ' ')}</span>
                  <span>{new Date(tip.timestamp || tip.dispatchedAt || tip.date || Date.now()).toLocaleDateString()}</span>
                </div>
                <h4 className="text-xs font-black text-slate-900 leading-snug">
                  {tip.title || tip.topic || 'Simeon Squad Daily Drop'}
                </h4>
                <p className="text-[11px] text-slate-600 line-clamp-3 leading-relaxed font-normal">
                  {tip.body || tip.workoutTip || 'Daily fitness coaching tip from Coach Simeon.'}
                </p>
                <div className="pt-1 flex items-center justify-between text-[10px] text-orange-900 font-bold">
                  <span>Target: {athletes.length || 1} Athletes</span>
                  <span className="text-emerald-700">✓ Sent</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-slate-50 text-slate-500 text-xs text-center">
            No daily tips sent yet today. Click "Send AI Tip Now" to dispatch the first one!
          </div>
        )}
      </div>

      {/* AUTOMATED EMAIL BROADCASTER & MEMBER MAILER STATION */}
      <div className="p-6 rounded-3xl bg-white border border-orange-200 shadow-md space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-orange-100">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 flex items-center">
                <Mail className="w-3 h-3 mr-1 text-orange-600" />
                Email Engine
              </span>
              <span className="text-xs font-bold text-slate-500">
                Automated Welcome Mails + Daily 06:00 Squad Broadcasts
              </span>
            </div>
            <h3 className="text-lg font-black text-slate-900 mt-0.5">
              Squad Member Email Automation & Delivery Monitor
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {googleUser ? (
              <button
                onClick={() => handlePromptLiveGmailBroadcast()}
                className="px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black text-xs uppercase tracking-wider transition-all active:scale-95 cursor-pointer flex items-center space-x-1.5 shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Deliver Tip via Gmail</span>
              </button>
            ) : (
              <button
                onClick={handleConnectGmail}
                disabled={isGoogleSigningIn}
                className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all active:scale-95 cursor-pointer flex items-center space-x-1.5 shadow-sm"
              >
                <Mail className="w-3.5 h-3.5 text-orange-400" />
                <span>{isGoogleSigningIn ? "Connecting..." : "Connect Live Gmail"}</span>
              </button>
            )}

            <button
              onClick={() => setShowEmailConfigModal(true)}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors cursor-pointer flex items-center space-x-1.5"
            >
              <Settings className="w-3.5 h-3.5 text-slate-600" />
              <span>SMTP Fallback</span>
            </button>

            <button
              onClick={handleSyncEmailSubscribers}
              disabled={isSyncingEmail}
              className="px-3.5 py-2 rounded-xl bg-orange-100 hover:bg-orange-200 text-orange-950 font-bold text-xs transition-all active:scale-95 cursor-pointer disabled:opacity-50 flex items-center space-x-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingEmail ? 'animate-spin' : ''}`} />
              <span>Sync Squad List</span>
            </button>

            <button
              onClick={handleBroadcastEmailNow}
              disabled={isBroadcastingEmail}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer disabled:opacity-50 flex items-center space-x-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isBroadcastingEmail ? "Broadcasting..." : "Broadcast Tip"}</span>
            </button>
          </div>
        </div>

        {/* Live Gmail Workspace Authentication Card */}
        {!googleUser ? (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-50/80 via-amber-50/70 to-white border border-orange-200/90 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-100 text-orange-900 flex items-center">
                  <Mail className="w-3 h-3 mr-1 text-orange-600" />
                  Live Gmail OAuth Integration
                </span>
                <span className="text-xs font-bold text-slate-700">Official Google Workspace API</span>
              </div>
              <p className="text-xs text-slate-600 max-w-2xl">
                Connect Coach Simeon's verified Gmail account (<span className="font-mono text-slate-900 font-bold">{OWNER_EMAIL}</span>) to deliver daily workout guidance and nutrition advice directly to subscriber inboxes.
              </p>
            </div>

            <div className="shrink-0 flex items-center">
              <button
                onClick={handleConnectGmail}
                disabled={isGoogleSigningIn}
                className="gsi-material-button"
                type="button"
              >
                <div className="gsi-material-button-state"></div>
                <div className="gsi-material-button-content-wrapper">
                  <div className="gsi-material-button-icon">
                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: 'block' }}>
                      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                      <path fill="none" d="M0 0h48v48H0z"></path>
                    </svg>
                  </div>
                  <span className="gsi-material-button-contents">
                    {isGoogleSigningIn ? "Signing in..." : "Sign in with Google"}
                  </span>
                </div>
              </button>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center space-x-3">
              {googleUser.photoURL ? (
                <img
                  src={googleUser.photoURL}
                  alt="Google Avatar"
                  className="w-10 h-10 rounded-full border border-emerald-300 shadow-xs"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-black flex items-center justify-center text-sm shadow-xs">
                  {(googleUser.email || 'G')[0].toUpperCase()}
                </div>
              )}
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900 flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-700" />
                    Live Gmail Active
                  </span>
                  <span className="text-xs font-bold text-slate-900">{googleUser.displayName || 'Coach Simeon'}</span>
                </div>
                <div className="text-xs font-mono font-bold text-emerald-950 mt-0.5 flex items-center space-x-2">
                  <span>{googleUser.email}</span>
                  {gmailProfile?.messagesTotal !== undefined && (
                    <span className="font-sans font-normal text-slate-500 text-[11px]">
                      • {gmailProfile.messagesTotal} total messages
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => handlePromptLiveGmailBroadcast()}
                className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-sm active:scale-95 cursor-pointer flex items-center space-x-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Deliver Tip via Live Gmail</span>
              </button>
              <button
                onClick={handleDisconnectGmail}
                className="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold text-xs transition-colors cursor-pointer"
              >
                Disconnect
              </button>
            </div>
          </div>
        )}

        {/* Email Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-200/80">
            <div className="flex items-center justify-between text-xs text-orange-800 font-bold mb-1">
              <span>Subscribed Members</span>
              <Users className="w-4 h-4 text-orange-600" />
            </div>
            <div className="text-2xl font-black text-orange-950">
              {emailStatus?.subscribersCount ?? 0}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">
              From {athletes.length} registered athletes
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80">
            <div className="flex items-center justify-between text-xs text-amber-800 font-bold mb-1">
              <span>Daily Scheduler</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-sm font-black text-amber-950 mt-1">
              {emailStatus?.scheduler?.isActive ? 'Active (06:00 & 18:00 UTC)' : 'Running (Twice Daily)'}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5 truncate">
              {emailStatus?.scheduler?.nextInvocation ? `Next: ${new Date(emailStatus.scheduler.nextInvocation).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Automated Cron Ready'}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
            <div className="flex items-center justify-between text-xs text-emerald-800 font-bold mb-1">
              <span>Gateway Status</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-xs font-black text-emerald-950 mt-1">
              {emailStatus?.configured ? 'Live Gmail Connected' : 'Simulation & Preview Mode'}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5 truncate">
              {emailStatus?.gmailAddress || 'aondoaversimeon2@gmail.com'}
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200/80">
            <div className="flex items-center justify-between text-xs text-sky-800 font-bold mb-1">
              <span>Logged Dispatches</span>
              <Inbox className="w-4 h-4 text-sky-600" />
            </div>
            <div className="text-2xl font-black text-sky-950">
              {emailStatus?.recentDispatches?.length ?? 0}
            </div>
            <div className="text-[10px] text-slate-500 mt-0.5">
              Welcome & tip broadcasts
            </div>
          </div>
        </div>

        {/* Quick Test Email Dispatch Bar */}
        <div className="p-4 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Send Instant Test Verification Email</div>
              <div className="text-[11px] text-slate-400">Verifies recipient inbox delivery & formatting</div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="email"
              value={testEmailAddress}
              onChange={(e) => setTestEmailAddress(e.target.value)}
              placeholder="coach@example.com"
              className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-white font-mono text-xs focus:outline-hidden focus:border-orange-500 min-w-[210px]"
            />
            <button
              onClick={handleSendTestEmail}
              disabled={isSendingTestEmail}
              className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all active:scale-95 cursor-pointer disabled:opacity-50 shrink-0"
            >
              {isSendingTestEmail ? "Sending..." : "Send Test"}
            </button>
          </div>
        </div>

        {/* Recent Dispatches Log */}
        {emailStatus?.recentDispatches && emailStatus.recentDispatches.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span className="flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1 text-orange-600" />
                Recent Automated & Manual Dispatches
              </span>
              <span className="text-[11px] text-slate-400 font-normal">
                Last {emailStatus.recentDispatches.length} events
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">Type</th>
                    <th className="py-2.5 px-3">Subject</th>
                    <th className="py-2.5 px-3">Recipients</th>
                    <th className="py-2.5 px-3">Time</th>
                    <th className="py-2.5 px-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {emailStatus.recentDispatches.map((disp: any) => (
                    <tr key={disp.id} className="hover:bg-orange-50/30 transition-colors">
                      <td className="py-2 px-3">
                        <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] uppercase ${
                          disp.type === 'welcome' 
                            ? 'bg-purple-100 text-purple-800' 
                            : disp.type === 'daily_tip'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {disp.type.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-2 px-3 font-semibold text-slate-900 truncate max-w-[220px]">
                        {disp.subject}
                      </td>
                      <td className="py-2 px-3 font-mono text-[11px] text-slate-600">
                        {disp.recipients?.length === 1 ? disp.recipients[0] : `${disp.recipientCount} athletes`}
                      </td>
                      <td className="py-2 px-3 text-slate-500 text-[11px]">
                        {new Date(disp.dispatchedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="py-2 px-3 text-right">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          disp.simulated 
                            ? 'bg-amber-100 text-amber-800' 
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {disp.simulated ? '✓ Dispatched (Preview)' : '✓ Delivered (Live)'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* GitHub Config Modal / Drawer */}
      {isConfigOpen && (
        <div className="p-6 rounded-3xl bg-slate-950 text-white border border-white/15 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black flex items-center">
              <GitBranch className="w-4 h-4 mr-2 text-orange-400" />
              GitHub Repository & Personal Access Token
            </h3>
            <button
              onClick={() => setIsConfigOpen(false)}
              className="text-slate-400 hover:text-white text-xs font-bold cursor-pointer"
            >
              Close
            </button>
          </div>

          <form onSubmit={handleSaveConfig} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Target Repository
              </label>
              <input
                type="text"
                value={githubRepo}
                onChange={(e) => setGithubRepo(e.target.value)}
                placeholder="username/repository"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white font-mono text-xs focus:outline-hidden focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Personal Access Token (PAT with 'repo' scope)
              </label>
              <input
                type="password"
                value={githubToken}
                onChange={(e) => setGithubToken(e.target.value)}
                placeholder="ghp_xxxxxxxxxxxx"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white font-mono text-xs focus:outline-hidden focus:border-orange-500"
              />
            </div>

            <div className="md:col-span-2 flex items-center justify-between pt-2">
              <p className="text-[11px] text-slate-400">
                Token is securely stored in memory and used for server-side dispatching.
              </p>
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={handleTestPing}
                  disabled={isTestingPing}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-orange-300 font-bold text-xs uppercase transition-colors cursor-pointer"
                >
                  {isTestingPing ? 'Testing...' : 'Test Ping'}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase transition-all cursor-pointer"
                >
                  Save Settings
                </button>
              </div>
            </div>
          </form>

          {lastTestResult && (
            <div className={`p-3 rounded-xl text-xs font-mono ${lastTestResult.success ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800' : 'bg-rose-950/80 text-rose-300 border border-rose-800'}`}>
              {lastTestResult.success ? (
                <div className="flex items-center justify-between">
                  <span>✓ Connection Successful! Issue #{lastTestResult.issueNumber} opened.</span>
                  {lastTestResult.issueUrl && (
                    <a href={lastTestResult.issueUrl} target="_blank" rel="noreferrer" className="underline font-bold flex items-center">
                      View on GitHub <ExternalLink className="w-3 h-3 ml-1" />
                    </a>
                  )}
                </div>
              ) : (
                <div>✕ Ping Error: {lastTestResult.reason}</div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Athlete Directory Controls & Table */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search athlete by name or contact..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-hidden focus:border-orange-500"
              />
            </div>

            <select
              value={selectedGoal}
              onChange={(e) => setSelectedGoal(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 bg-slate-50"
            >
              <option value="all">All Goals</option>
              <option value="fat_loss">Fat Loss</option>
              <option value="muscle_gain">Muscle Gain</option>
              <option value="stamina">Stamina</option>
              <option value="general_health">General Health</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleSyncAll}
              disabled={isSyncingAll}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-black text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingAll ? 'animate-spin' : ''}`} />
              <span>Sync All to GitHub</span>
            </button>

            <button
              onClick={handleExportCSV}
              className="px-3.5 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 font-bold text-xs uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Athletes Table */}
        <div className="overflow-x-auto rounded-2xl border border-slate-100">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-extrabold border-b border-slate-100">
              <tr>
                <th className="p-3.5">Athlete Name</th>
                <th className="p-3.5">Contact (Email/Phone)</th>
                <th className="p-3.5">Goal & Level</th>
                <th className="p-3.5">Date Registered</th>
                <th className="p-3.5">GitHub Sync Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAthletes.length > 0 ? (
                filteredAthletes.map((athlete) => (
                  <tr key={athlete.id} className="hover:bg-orange-50/40 transition-colors">
                    <td className="p-3.5 font-black text-slate-900">
                      {athlete.name}
                    </td>
                    <td className="p-3.5 font-mono text-slate-600">
                      {athlete.contact || <span className="text-slate-400 italic">No contact provided</span>}
                    </td>
                    <td className="p-3.5">
                      <span className="font-bold text-orange-700 uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-md bg-orange-100">
                        {athlete.fitnessGoal.replace('_', ' ')}
                      </span>
                      <span className="ml-1.5 text-slate-500 font-medium text-[11px]">
                        ({athlete.fitnessLevel})
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-500 font-medium">
                      {new Date(athlete.joinedAt).toLocaleDateString()}
                    </td>
                    <td className="p-3.5">
                      {athlete.syncedToGithub ? (
                        <div className="flex items-center space-x-1.5 text-emerald-600 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Synced</span>
                          {athlete.githubIssueUrl && (
                            <a
                              href={athlete.githubIssueUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-orange-500 hover:text-orange-600"
                              title="View GitHub Issue"
                            >
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      ) : (
                        <span className="text-amber-600 font-bold text-[11px]">
                          Pending Sync
                        </span>
                      )}
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => handleDeleteAthlete(athlete.id, athlete.name)}
                        className="p-1.5 text-rose-500 hover:text-rose-700 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Delete from roster"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    {isLoading ? "Loading athlete data..." : "No athletes found matching the filters."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Simulate Modal */}
      {showSimModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
          <div className="max-w-md w-full p-6 rounded-3xl bg-white border border-orange-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900">
                Register Test Athlete
              </h3>
              <button
                onClick={() => setShowSimModal(false)}
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSimulateRegister} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Athlete Name
                </label>
                <input
                  type="text"
                  required
                  value={simName}
                  onChange={(e) => setSimName(e.target.value)}
                  placeholder="e.g. Victor Osimhen"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-hidden focus:border-orange-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Email or Phone Number
                </label>
                <input
                  type="text"
                  value={simContact}
                  onChange={(e) => setSimContact(e.target.value)}
                  placeholder="e.g. osimhen@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-hidden focus:border-orange-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Fitness Goal
                </label>
                <select
                  value={simGoal}
                  onChange={(e: any) => setSimGoal(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800"
                >
                  <option value="fat_loss">Fat Loss & Flat Belly</option>
                  <option value="muscle_gain">Muscle Gain & Hypertrophy</option>
                  <option value="stamina">Stamina & Agility</option>
                  <option value="general_health">General Health</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Experience Level
                </label>
                <select
                  value={simLevel}
                  onChange={(e: any) => setSimLevel(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isRegistering}
                className="w-full py-3.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md active:scale-98 cursor-pointer disabled:opacity-50"
              >
                {isRegistering ? "Generating AI Welcome & Syncing..." : "Simulate Registration & Send Alert"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Gmail SMTP Configuration Modal */}
      {showEmailConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-fade-in">
          <div className="max-w-lg w-full p-6 sm:p-7 rounded-3xl bg-white border border-orange-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    Live Gmail Gateway Configuration
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Deliver tips directly from Coach Simeon's inbox
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowEmailConfigModal(false);
                  setEmailConfigMsg(null);
                }}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-orange-50/80 border border-orange-200/80 text-xs text-orange-950 space-y-1.5 leading-relaxed">
              <div className="font-bold flex items-center text-orange-900">
                <Key className="w-3.5 h-3.5 mr-1.5 text-orange-600" />
                How to set up your Google App Password:
              </div>
              <ol className="list-decimal pl-4 space-y-1 text-[11px] text-orange-900/90 font-medium">
                <li>Go to your <strong>Google Account</strong> &gt; <strong>Security</strong>.</li>
                <li>Ensure <strong>2-Step Verification</strong> is ON.</li>
                <li>Search for <strong>App Passwords</strong> and create one named "Simeon Fitness".</li>
                <li>Paste the 16-character generated code below.</li>
              </ol>
            </div>

            <form onSubmit={handleSaveEmailConfig} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Coach Simeon Sender Gmail Address
                </label>
                <input
                  type="email"
                  required
                  value={configGmail}
                  onChange={(e) => setConfigGmail(e.target.value)}
                  placeholder="aondoaversimeon2@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-hidden focus:border-orange-500 font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center justify-between">
                  <span>Google App Password (16 characters)</span>
                  <span className="text-[10px] text-slate-400 font-normal">e.g. abcd efgh ijkl mnop</span>
                </label>
                <input
                  type="password"
                  value={configAppPassword}
                  onChange={(e) => setConfigAppPassword(e.target.value)}
                  placeholder="Paste 16-character Google App Password"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono text-slate-900 focus:outline-hidden focus:border-orange-500"
                />
              </div>

              {emailConfigMsg && (
                <div className={`p-3 rounded-xl text-xs font-medium ${
                  emailConfigMsg.type === 'success' 
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' 
                    : emailConfigMsg.type === 'error'
                    ? 'bg-rose-50 text-rose-900 border border-rose-200'
                    : 'bg-sky-50 text-sky-900 border border-sky-200'
                }`}>
                  {emailConfigMsg.text}
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={handleVerifySmtpConnection}
                  disabled={isVerifyingSmtp}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-1.5"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isVerifyingSmtp ? 'animate-spin' : ''}`} />
                  <span>{isVerifyingSmtp ? "Testing..." : "Test SMTP Gateway"}</span>
                </button>

                <button
                  type="submit"
                  disabled={isSavingEmailConfig}
                  className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{isSavingEmailConfig ? "Saving..." : "Save Gmail Settings"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MANDATORY LIVE GMAIL BROADCAST USER CONFIRMATION MODAL */}
      {showGmailConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-fade-in">
          <div className="max-w-lg w-full p-6 sm:p-7 rounded-3xl bg-white border border-orange-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    Confirm Live Gmail Broadcast
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Direct dispatch from Coach Simeon's verified Gmail
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowGmailConfirmModal(false);
                  setPendingGmailPayload(null);
                }}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-950 space-y-2 leading-relaxed">
              <div className="flex items-center space-x-1.5 font-bold text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Google Workspace Live Transmission Notice</span>
              </div>
              <p>
                You are about to dispatch an official fitness tip email from your connected Gmail address (<strong>{googleUser?.email || OWNER_EMAIL}</strong>) to <strong>{pendingGmailPayload?.recipients.length || 0} registered subscribers</strong>.
              </p>
            </div>

            {/* Email Preview Box */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold border-b border-slate-200 pb-2">
                <span>Sender: <strong className="text-slate-900">{googleUser?.email || OWNER_EMAIL}</strong></span>
                <span className="text-emerald-700 font-bold">● Live OAuth 2.0</span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Subject</span>
                <span className="font-bold text-slate-900 text-xs">
                  🇳🇬 Simeon Fitness: {pendingGmailPayload?.tipTitle || "Core Biomechanics & Nigerian Nutrition"}
                </span>
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Workout Tip</span>
                <p className="text-slate-700 text-[11px] leading-relaxed">
                  {pendingGmailPayload?.tipContent}
                </p>
              </div>
              {pendingGmailPayload?.actionChallenge && (
                <div>
                  <span className="text-[10px] font-bold text-orange-600 uppercase tracking-wider block">Daily Action Challenge</span>
                  <p className="text-slate-800 text-[11px] font-semibold">
                    {pendingGmailPayload.actionChallenge}
                  </p>
                </div>
              )}
            </div>

            {/* Target Subscribers List */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
                <span>Subscribers Receiving This Dispatch ({pendingGmailPayload?.recipients.length || 0})</span>
              </div>
              <div className="max-h-24 overflow-y-auto p-2 rounded-xl bg-slate-100 border border-slate-200/80 flex flex-wrap gap-1.5">
                {pendingGmailPayload?.recipients && pendingGmailPayload.recipients.length > 0 ? (
                  pendingGmailPayload.recipients.map((recip, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md bg-white text-slate-800 font-mono text-[10px] font-bold shadow-2xs border border-slate-200">
                      {recip}
                    </span>
                  ))
                ) : (
                  <span className="text-[11px] text-slate-400 italic">No subscribers found</span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setShowGmailConfirmModal(false);
                  setPendingGmailPayload(null);
                }}
                disabled={isDeliveringViaGmail}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirmLiveGmailBroadcast}
                disabled={isDeliveringViaGmail}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer disabled:opacity-50 flex items-center justify-center space-x-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isDeliveringViaGmail ? "Delivering via Gmail..." : "Confirm & Send via Gmail"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
