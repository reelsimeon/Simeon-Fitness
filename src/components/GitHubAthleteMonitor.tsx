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
  MessageSquare, 
  BellRing, 
  ShieldCheck, 
  Flame, 
  Dumbbell, 
  Zap, 
  Heart, 
  Check, 
  AlertCircle,
  Clock,
  Sparkles,
  ChevronRight,
  GitBranch,
  Trash2,
  Plus
} from 'lucide-react';
import { AthleteRegistration } from '../types';

interface GitHubAthleteMonitorProps {
  onToast: (msg: string) => void;
}

export function GitHubAthleteMonitor({ onToast }: GitHubAthleteMonitorProps) {
  const [athletes, setAthletes] = useState<AthleteRegistration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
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

  // Fetch athletes and github status
  const loadData = async () => {
    setIsLoading(true);
    try {
      const [athletesRes, ghRes] = await Promise.all([
        fetch('/api/athletes'),
        fetch('/api/github/status')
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
    } catch (err) {
      console.error('Error loading athlete monitoring data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Test connection to GitHub
  const handleTestPing = async () => {
    setIsTestingPing(true);
    setLastTestResult(null);
    try {
      const res = await fetch('/api/github/test-ping', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customNote: `Live test ping from Coach Simeon's athlete monitor interface`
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
        headers: { 'Content-Type': 'application/json' },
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
      }
    } catch {
      onToast('Failed to save GitHub configuration');
    }
  };

  // Sync all unsynced athletes
  const handleSyncAll = async () => {
    setIsSyncingAll(true);
    try {
      const res = await fetch('/api/github/sync-all', { method: 'POST' });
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
      const res = await fetch(`/api/athletes/${id}`, { method: 'DELETE' });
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
          notes: `Simulated registration to test GitHub live notification alert.`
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

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner / Coach Hero */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-zinc-900 to-orange-950 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-orange-500/30">
        <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-black bg-orange-500 text-white uppercase tracking-wider shadow-sm">
                <BellRing className="w-3.5 h-3.5 mr-1.5" />
                Live GitHub Registration Monitor
              </span>
              <span className="text-xs font-bold text-orange-300">
                Coach Simeon Dispatch
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              Monitor Registered Athletes & <span className="text-orange-400">GitHub Alerts</span>
            </h2>
            <p className="text-sm text-zinc-300 font-normal leading-relaxed">
              Every time an athlete signs up on Simeon Fitness, an automated notification and issue is logged to your GitHub repository. You receive instant push alerts on the GitHub mobile app and email alerts to <strong className="text-white">aondoaversimeon2@gmail.com</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => setShowSimModal(true)}
              className="flex items-center justify-center space-x-2 px-4 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-orange-500/25 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Register Test Athlete</span>
            </button>

            <button
              onClick={() => setIsConfigOpen(!isConfigOpen)}
              className="flex items-center justify-center space-x-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs uppercase tracking-wider border border-white/20 transition-all cursor-pointer"
            >
              <GitBranch className="w-4 h-4 text-orange-400" />
              <span>GitHub Settings</span>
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
            <span className="text-2xl sm:text-3xl font-black text-white">{athletes.length}</span>
            <p className="text-[10px] text-zinc-400 mt-0.5">Signed up on app</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between text-xs text-zinc-400 font-bold mb-1">
              <span>Synced to GitHub</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <span className="text-2xl sm:text-3xl font-black text-emerald-400">{syncedCount}</span>
            <p className="text-[10px] text-zinc-400 mt-0.5">Issues dispatched</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between text-xs text-zinc-400 font-bold mb-1">
              <span>Target Repo</span>
              <GitBranch className="w-4 h-4 text-orange-400" />
            </div>
            <span className="text-xs sm:text-sm font-black text-orange-300 truncate block" title={githubRepo}>
              {githubRepo.split('/')[1] || githubRepo}
            </span>
            <p className="text-[10px] text-zinc-400 mt-0.5 truncate">{githubRepo.split('/')[0]}</p>
          </div>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-center justify-between text-xs text-zinc-400 font-bold mb-1">
              <span>Sync Channel</span>
              <ShieldCheck className="w-4 h-4 text-amber-400" />
            </div>
            <span className={`text-xs sm:text-sm font-black ${hasToken ? 'text-emerald-400' : 'text-amber-400'}`}>
              {hasToken ? 'Active & Ready' : 'Token Ready to Test'}
            </span>
            <p className="text-[10px] text-zinc-400 mt-0.5">Push + Email alerts</p>
          </div>
        </div>
      </div>

      {/* GitHub Repository Quick Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-orange-200 shadow-sm">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 font-black shrink-0">
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-black text-slate-900">GitHub Repository:</span>
              <a
                href={`https://github.com/${githubRepo}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-orange-600 hover:underline flex items-center"
              >
                <span>{githubRepo}</span>
                <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </div>
            <p className="text-[11px] text-slate-500">
              Issues will be created at <code className="text-slate-800 bg-slate-100 px-1 py-0.5 rounded text-[10px]">https://github.com/{githubRepo}/issues</code>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleTestPing}
            disabled={isTestingPing}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer shadow-xs"
            title="Dispatch a test connection issue to verify GitHub alerts"
          >
            <Send className={`w-3.5 h-3.5 ${isTestingPing ? 'animate-bounce' : ''}`} />
            <span>{isTestingPing ? 'Testing Alert...' : 'Test GitHub Alert'}</span>
          </button>

          <button
            onClick={handleSyncAll}
            disabled={isSyncingAll || athletes.every(a => a.syncedToGithub)}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-black text-white font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-40 cursor-pointer"
            title="Create GitHub issues for all unsynced athletes"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-orange-400 ${isSyncingAll ? 'animate-spin' : ''}`} />
            <span>Sync Unsynced ({athletes.filter(a => !a.syncedToGithub).length})</span>
          </button>

          <a
            href={`https://github.com/${githubRepo}/issues`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
          >
            <span>View Issues</span>
            <ExternalLink className="w-3 h-3 text-slate-600" />
          </a>
        </div>
      </div>

      {/* Test Ping Diagnostic Banner (if available) */}
      {lastTestResult && (
        <div className={`p-4 rounded-2xl border transition-all ${
          lastTestResult.success 
            ? 'bg-emerald-50 border-emerald-200 text-emerald-950' 
            : 'bg-amber-50 border-amber-200 text-amber-950'
        }`}>
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              {lastTestResult.success ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider">
                  {lastTestResult.success ? 'GitHub Connection Alert Sent Successfully!' : 'GitHub Test Notice'}
                </h4>
                <p className="text-xs font-medium mt-0.5 leading-relaxed">
                  {lastTestResult.success
                    ? `Test issue #${lastTestResult.issueNumber} was created on https://github.com/${githubRepo}. Coach Simeon will receive a mobile push notification and email alert!`
                    : lastTestResult.reason}
                </p>
                {lastTestResult.issueUrl && (
                  <a
                    href={lastTestResult.issueUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center text-xs font-black text-emerald-700 hover:underline mt-2"
                  >
                    <span>Open Created Issue on GitHub</span>
                    <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                )}
              </div>
            </div>
            <button
              onClick={() => setLastTestResult(null)}
              className="text-slate-400 hover:text-slate-600 text-xs font-bold"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Expandable GitHub Configuration Drawer */}
      {isConfigOpen && (
        <div className="p-6 rounded-3xl bg-white border border-orange-200 shadow-lg space-y-4 animate-scale-up">
          <div className="flex items-center justify-between border-b border-orange-100 pb-3">
            <div className="flex items-center space-x-2">
              <GitBranch className="w-5 h-5 text-orange-600" />
              <h3 className="text-base font-black text-slate-900">GitHub Connection & Token Settings</h3>
            </div>
            <button
              onClick={() => setIsConfigOpen(false)}
              className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-xs"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                To have registrations automatically post issues to your repository, you can provide a GitHub Personal Access Token (PAT) with <code className="bg-orange-50 text-orange-900 px-1 py-0.5 rounded font-mono text-[11px]">issues:write</code> or <code className="bg-orange-50 text-orange-900 px-1 py-0.5 rounded font-mono text-[11px]">repo</code> scope.
              </p>

              <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-200 text-xs space-y-1.5">
                <span className="font-bold text-orange-900 block">How to get a GitHub Token:</span>
                <ol className="list-decimal list-inside space-y-1 text-slate-700">
                  <li>Go to GitHub → Settings → Developer Settings → Personal access tokens</li>
                  <li>Generate classic token or fine-grained token with <strong>Issues (read and write)</strong></li>
                  <li>Paste token below or configure in AI Studio Settings as <code className="font-mono text-orange-800">GITHUB_TOKEN</code></li>
                </ol>
              </div>
            </div>

            <form onSubmit={handleSaveConfig} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1 uppercase tracking-wide">
                  Target GitHub Repository (owner/repo)
                </label>
                <input
                  type="text"
                  value={githubRepo}
                  onChange={(e) => setGithubRepo(e.target.value)}
                  placeholder="e.g. aondoaversimeon2/simeon-fitness"
                  className="w-full px-4 py-2.5 rounded-xl border border-orange-200 font-bold text-xs text-slate-900 focus:ring-2 focus:ring-orange-500 bg-orange-50/20"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1 uppercase tracking-wide">
                  GitHub Personal Access Token (PAT)
                </label>
                <input
                  type="password"
                  value={githubToken}
                  onChange={(e) => setGithubToken(e.target.value)}
                  placeholder={hasToken ? "•••••••••••••••• (Token configured)" : "ghp_xxxxxxxxxxxx"}
                  className="w-full px-4 py-2.5 rounded-xl border border-orange-200 font-mono text-xs text-slate-900 focus:ring-2 focus:ring-orange-500 bg-orange-50/20"
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                >
                  Save GitHub Configuration
                </button>
                <button
                  type="button"
                  onClick={() => setIsConfigOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Athlete Registration Table Header & Controls */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black text-slate-900">
              Registered Athletes Roster ({filteredAthletes.length})
            </h3>
            <p className="text-xs text-slate-500">
              Athletes who registered their profiles on Simeon Fitness
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportCSV}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-white hover:bg-orange-50 text-slate-700 hover:text-orange-900 border border-slate-200 font-bold text-xs transition-colors cursor-pointer"
              title="Download registered athletes as CSV spreadsheet"
            >
              <Download className="w-3.5 h-3.5 text-orange-600" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={loadData}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-white hover:bg-orange-50 text-slate-700 border border-slate-200 font-bold text-xs transition-colors cursor-pointer"
              title="Refresh athlete list"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-slate-600 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-white rounded-2xl border border-orange-200">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or WhatsApp/email..."
              className="w-full pl-9 pr-4 py-2 rounded-xl text-xs font-bold text-slate-900 placeholder:font-normal placeholder:text-slate-400 bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <select
              value={selectedGoal}
              onChange={(e) => setSelectedGoal(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-orange-500"
            >
              <option value="all">All Fitness Goals</option>
              <option value="fat_loss">Fat Loss & Flat Belly</option>
              <option value="muscle_gain">Build Muscle & Strength</option>
              <option value="stamina">Stamina & Agility</option>
              <option value="general_health">Healthy Living & Longevity</option>
            </select>
          </div>

          <div>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-orange-500"
            >
              <option value="all">All Experience Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Athletes List */}
        {isLoading ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-orange-100">
            <RefreshCw className="w-8 h-8 text-orange-500 animate-spin mx-auto mb-3" />
            <p className="text-xs font-bold text-slate-500">Loading registered athletes...</p>
          </div>
        ) : filteredAthletes.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-dashed border-orange-300 space-y-3">
            <Users className="w-10 h-10 text-orange-400 mx-auto" />
            <h4 className="text-sm font-black text-slate-800">No athletes match your filters</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Clear your search or click "Register Test Athlete" above to simulate a new registration and test GitHub dispatch!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredAthletes.map((athlete) => {
              const goalIcons = {
                fat_loss: Flame,
                muscle_gain: Dumbbell,
                stamina: Zap,
                general_health: Heart
              };
              const GoalIcon = goalIcons[athlete.fitnessGoal] || Flame;
              const cleanPhone = athlete.contact ? athlete.contact.replace(/[^0-9]/g, '') : null;

              return (
                <div
                  key={athlete.id}
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-orange-200/90 shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex items-start space-x-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white font-black text-lg flex items-center justify-center shadow-sm shrink-0">
                      {athlete.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-black text-base text-slate-900">{athlete.name}</h4>
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-orange-100 text-orange-900 border border-orange-300">
                          {athlete.fitnessLevel}
                        </span>
                      </div>

                      <div className="flex items-center space-x-3 text-xs text-slate-500 mt-1 flex-wrap">
                        <span className="flex items-center text-orange-700 font-bold">
                          <GoalIcon className="w-3.5 h-3.5 mr-1" />
                          {athlete.fitnessGoal.replace('_', ' ').toUpperCase()}
                        </span>
                        <span>•</span>
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1 text-slate-400" />
                          {new Date(athlete.joinedAt).toLocaleDateString()} at {new Date(athlete.joinedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {athlete.contact && (
                          <>
                            <span>•</span>
                            <span className="font-semibold text-slate-700">{athlete.contact}</span>
                          </>
                        )}
                      </div>

                      {athlete.notes && (
                        <p className="text-xs text-slate-600 mt-1.5 italic bg-orange-50/60 px-2.5 py-1 rounded-lg border border-orange-100 inline-block">
                          "{athlete.notes}"
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-center flex-wrap">
                    {/* GitHub Sync Status Badge */}
                    {athlete.syncedToGithub && athlete.githubIssueUrl ? (
                      <a
                        href={athlete.githubIssueUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-300 font-black text-xs hover:bg-emerald-100 transition-colors"
                        title="View issue on GitHub"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Issue #{athlete.githubIssueNumber || 'Logged'}</span>
                        <ExternalLink className="w-3 h-3 ml-0.5" />
                      </a>
                    ) : (
                      <span className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-300 font-bold text-xs">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        <span>Pending Sync</span>
                      </span>
                    )}

                    {/* WhatsApp Action */}
                    {cleanPhone && cleanPhone.length >= 10 && (
                      <a
                        href={`https://wa.me/${cleanPhone.startsWith('0') ? '234' + cleanPhone.slice(1) : cleanPhone}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors shadow-xs"
                        title="Direct message this athlete on WhatsApp"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    )}

                    {/* Delete Action */}
                    <button
                      onClick={() => handleDeleteAthlete(athlete.id, athlete.name)}
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Remove from monitoring list"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Simulate Athlete Registration Modal */}
      {showSimModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="max-w-md w-full p-6 sm:p-8 rounded-[32px] bg-white border border-orange-200 shadow-2xl space-y-4 animate-scale-up">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-10 h-10 rounded-2xl bg-orange-500 text-white flex items-center justify-center font-black">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-black text-slate-900">Register Test Athlete</h4>
                  <p className="text-xs text-orange-600 font-bold">Simulate Sign-Up & GitHub Dispatch</p>
                </div>
              </div>
              <button
                onClick={() => setShowSimModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSimulateRegister} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1 uppercase tracking-wide">
                  Athlete Name *
                </label>
                <input
                  type="text"
                  required
                  value={simName}
                  onChange={(e) => setSimName(e.target.value)}
                  placeholder="e.g. Babatunde Johnson"
                  className="w-full px-4 py-2.5 rounded-xl border border-orange-200 font-bold text-sm text-slate-900 focus:ring-2 focus:ring-orange-500 bg-orange-50/20"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1 uppercase tracking-wide">
                  WhatsApp / Phone / Email
                </label>
                <input
                  type="text"
                  value={simContact}
                  onChange={(e) => setSimContact(e.target.value)}
                  placeholder="e.g. 08055512345"
                  className="w-full px-4 py-2.5 rounded-xl border border-orange-200 font-medium text-sm text-slate-900 focus:ring-2 focus:ring-orange-500 bg-orange-50/20"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1 uppercase tracking-wide">
                  Primary Fitness Goal
                </label>
                <select
                  value={simGoal}
                  onChange={(e: any) => setSimGoal(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-orange-200 font-bold text-xs text-slate-800 bg-orange-50/20 focus:ring-2 focus:ring-orange-500"
                >
                  <option value="fat_loss">Fat Loss & Flat Belly</option>
                  <option value="muscle_gain">Build Muscle & Strength</option>
                  <option value="stamina">Stamina & Agility</option>
                  <option value="general_health">Healthy Living & Longevity</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1 uppercase tracking-wide">
                  Experience Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Beginner', 'Intermediate', 'Advanced'] as const).map(lvl => (
                    <button
                      type="button"
                      key={lvl}
                      onClick={() => setSimLevel(lvl)}
                      className={`py-2 text-xs font-bold rounded-xl border transition-all ${
                        simLevel === lvl
                          ? 'bg-orange-500 text-white border-orange-500'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isRegistering}
                  className="w-full py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all active:scale-98 disabled:opacity-50 cursor-pointer"
                >
                  {isRegistering ? 'Registering & Dispatching...' : 'Register & Trigger GitHub Alert'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
