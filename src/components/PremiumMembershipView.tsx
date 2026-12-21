import { useState, useEffect, FormEvent } from 'react';
import {
  Check,
  Sparkles,
  RefreshCw,
  Send,
  Volume2,
  VolumeX,
  Copy,
  Zap,
  Dumbbell,
  Utensils,
  HeartHandshake,
  MessageCircle,
  Bot,
  ShieldCheck
} from 'lucide-react';
import {
  SubscriberMembership,
  VIPWelcomePack,
  AIVipTip,
  MemberProfile
} from '../types';
import { speakWithNigerianVoice, stopNigerianSpeech } from '../utils/nigerianVoiceCoach';
import {
  loadVipWelcomePack,
  saveVipWelcomePack,
  loadAITipsArchive,
  saveAITipToArchive
} from '../utils/storage';
import { COACH_SIMEON_PORTRAIT } from '../data/exerciseVideoCatalog';

interface PremiumMembershipViewProps {
  memberProfile: MemberProfile | null;
  onToast: (msg: string) => void;
  onNavigateToWorkout?: () => void;
  onSubscriptionChange?: (sub: SubscriberMembership | null) => void;
}

export function PremiumMembershipView({
  memberProfile,
  onToast,
  onNavigateToWorkout
}: PremiumMembershipViewProps) {
  const [welcomePack, setWelcomePack] = useState<VIPWelcomePack | null>(null);
  const [todayTip, setTodayTip] = useState<AIVipTip | null>(null);
  const [isGeneratingTip, setIsGeneratingTip] = useState(false);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [coachQuestion, setCoachQuestion] = useState('');
  const [coachAnswer, setCoachAnswer] = useState<string | null>(null);
  const [isAskingCoach, setIsAskingCoach] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    setWelcomePack(loadVipWelcomePack());
    const archive = loadAITipsArchive();
    if (archive.length > 0) {
      setTodayTip(archive[0]);
    }
  }, []);

  const handleGenerateSevenDayPlan = async () => {
    setIsGeneratingPlan(true);
    try {
      const res = await fetch('/api/ai/subscriber-welcome', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: memberProfile?.name || 'Champion',
          goal: memberProfile?.fitnessGoal || 'Fat Loss & Muscle Tone',
          fitnessLevel: memberProfile?.fitnessLevel || 'Beginner',
          dietaryPreferences: 'Standard Nigerian cuisine with portion control'
        })
      });

      if (res.ok) {
        const data = await res.json();
        const pack: VIPWelcomePack = {
          welcomeMessage: data.welcomeMessage,
          sevenDayPlan: data.sevenDayPlan,
          coachAdvice: data.coachAdvice,
          generatedAt: new Date().toISOString(),
          isAiGenerated: data.isAiGenerated
        };
        saveVipWelcomePack(pack);
        setWelcomePack(pack);
        onToast('Your free 7-day workout & Nigerian meal plan is ready!');
      }
    } catch {
      onToast('Could not refresh plan right now. Please try again.');
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  const handleGenerateTodayTip = async () => {
    setIsGeneratingTip(true);
    try {
      const res = await fetch('/api/ai/daily-vip-tip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'Daily Nutrition & High-Energy Workouts',
          subscriberGoal: memberProfile?.fitnessGoal || 'Overall Vitality'
        })
      });

      if (res.ok) {
        const data = await res.json();
        const tipObj = data.tip;
        const newTip: AIVipTip = {
          id: `ai-tip-${Date.now()}`,
          date: new Date().toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          }),
          title: tipObj.title || 'Nigerian Fitness & Fuel Insight',
          category: tipObj.category || 'Free Daily Coaching',
          greeting: tipObj.greeting || 'Greetings Champion!',
          insight: tipObj.insight || '',
          actionChallenge: tipObj.actionChallenge || '',
          broadcastReadyText: tipObj.broadcastReadyText || '',
          isAiGenerated: data.isAiGenerated
        };
        setTodayTip(newTip);
        saveAITipToArchive(newTip);
        onToast("Today's free coaching tip generated!");
      }
    } catch {
      onToast('Could not generate tip right now.');
    } finally {
      setIsGeneratingTip(false);
    }
  };

  const handleAskCoach = async (e: FormEvent) => {
    e.preventDefault();
    if (!coachQuestion.trim()) return;
    setIsAskingCoach(true);
    try {
      const res = await fetch('/api/ai/ask-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: coachQuestion,
          subscriberProfile: {
            name: memberProfile?.name || 'Athlete',
            fitnessGoal: memberProfile?.fitnessGoal || 'Fat Loss & Strength'
          }
        })
      });
      if (res.ok) {
        const data = await res.json();
        setCoachAnswer(data.answer);
      }
    } catch {
      setCoachAnswer(
        'Focus on steady portion control, 2.5–3 litres of water daily, and consistent full-range repetitions with Coach Simeon.'
      );
    } finally {
      setIsAskingCoach(false);
    }
  };

  const toggleSpeakTip = (text: string) => {
    if (isSpeaking) {
      stopNigerianSpeech();
      setIsSpeaking(false);
      return;
    }
    const ok = speakWithNigerianVoice(text, {
      onEnd: () => setIsSpeaking(false),
      addNaijaInflection: true
    });
    if (ok) setIsSpeaking(true);
    else onToast('Speech synthesis not supported in this browser.');
  };

  const handleCopyBroadcast = (text: string) => {
    navigator.clipboard.writeText(text);
    onToast('Copied coaching tip to clipboard!');
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Free All-Access Hero */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 border border-emerald-500/30 p-6 sm:p-8 shadow-xl text-white">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5">
          <img
            src={COACH_SIMEON_PORTRAIT}
            alt="Coach Simeon"
            referrerPolicy="no-referrer"
            className="w-20 h-20 rounded-2xl object-cover object-top border-2 border-emerald-400/70 shrink-0"
          />
          <div className="space-y-2.5 flex-1">
            <div className="inline-flex items-center gap-1.5 text-emerald-300 text-xs font-black uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Coach Simeon Performance Hub</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              Train with <span className="text-emerald-400">Coach Simeon</span>
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
              Every animated exercise demonstration, all 15 Daily Fitness Guide sections, rest timers, voice cues, and personalized 7-day Nigerian meal schedules in one focused training hub.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleGenerateSevenDayPlan}
                disabled={isGeneratingPlan}
                className="inline-flex items-center gap-1.5 px-5 min-h-[44px] rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer disabled:opacity-60"
              >
                <RefreshCw className={`w-4 h-4 ${isGeneratingPlan ? 'animate-spin' : ''}`} />
                <span>{isGeneratingPlan ? 'Generating Plan…' : 'Generate 7-Day Plan'}</span>
              </button>
              {onNavigateToWorkout && (
                <button
                  type="button"
                  onClick={onNavigateToWorkout}
                  className="inline-flex items-center gap-1.5 px-5 min-h-[44px] rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider border border-white/15 cursor-pointer"
                >
                  <Dumbbell className="w-4 h-4 text-emerald-300" />
                  <span>Open Live Workouts</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Free Daily Coaching Drop */}
      <div className="bg-white rounded-3xl p-5 sm:p-7 border border-emerald-200/80 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 block">
                Daily Coaching Engine
              </span>
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                Daily Fitness & Nigerian Nutrition Drop
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGenerateTodayTip}
            disabled={isGeneratingTip}
            className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingTip ? 'animate-spin' : ''}`} />
            <span>{isGeneratingTip ? 'Generating…' : "Get Today's Tip"}</span>
          </button>
        </div>

        {todayTip ? (
          <div className="bg-emerald-50/60 rounded-2xl p-5 border border-emerald-200/80 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
                  {todayTip.category} · {todayTip.date}
                </span>
                <h4 className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
                  {todayTip.title}
                </h4>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    toggleSpeakTip(
                      `${todayTip.title}. ${todayTip.insight}. Action: ${todayTip.actionChallenge}`
                    )
                  }
                  className="p-2.5 rounded-xl bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                  title={isSpeaking ? 'Stop voice' : 'Listen aloud'}
                >
                  {isSpeaking ? (
                    <VolumeX className="w-4 h-4 text-orange-600" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-emerald-600" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleCopyBroadcast(todayTip.broadcastReadyText || todayTip.insight)
                  }
                  className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
              </div>
            </div>

            <p className="text-sm text-slate-800 leading-relaxed">{todayTip.insight}</p>

            <div className="p-3.5 rounded-xl bg-white border border-emerald-200 flex items-start gap-2.5">
              <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-slate-800">
                <strong className="uppercase text-[10px] tracking-wider text-amber-800 block">
                  Today's Action Step
                </strong>
                {todayTip.actionChallenge}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-7 bg-slate-50 rounded-2xl border border-dashed border-emerald-300">
            <Sparkles className="w-7 h-7 text-emerald-500 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-800">
              Tap above to load today’s coaching insight
            </p>
          </div>
        )}

        {/* Ask Coach Simeon */}
        <div className="pt-4 border-t border-emerald-100 space-y-2.5">
          <h4 className="text-xs font-black uppercase text-slate-800 tracking-wider flex items-center gap-1.5">
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>Ask Coach Simeon (Workout & Diet Q&A)</span>
          </h4>
          <form onSubmit={handleAskCoach} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={coachQuestion}
              onChange={(e) => setCoachQuestion(e.target.value)}
              placeholder="e.g. What swallow portion supports a flat belly?"
              className="flex-1 px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              disabled={isAskingCoach || !coachQuestion.trim()}
              className="px-5 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isAskingCoach ? 'Thinking…' : 'Ask Coach'}</span>
            </button>
          </form>

          {coachAnswer && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
              <div className="flex items-center gap-1.5 text-emerald-700 font-bold mb-1">
                <Check className="w-4 h-4" />
                <span>Coach Simeon:</span>
              </div>
              {coachAnswer}
            </div>
          )}
        </div>

        {/* Free 7-Day Plan */}
        {welcomePack?.sevenDayPlan && (
          <div className="pt-5 border-t border-emerald-100 space-y-3">
            <div>
              <h4 className="text-base sm:text-lg font-black text-slate-900">
                Your 7-Day Workout & Nigerian Meal Plan
              </h4>
              <p className="text-xs text-slate-500">{welcomePack.coachAdvice}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {welcomePack.sevenDayPlan.map((dayPlan, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-emerald-800 uppercase">
                      {dayPlan.day}
                    </span>
                    <span className="text-[10px] font-bold text-slate-600 tabular-nums">
                      {dayPlan.waterTarget}
                    </span>
                  </div>
                  <h5 className="text-xs font-bold text-slate-900">{dayPlan.focus}</h5>
                  <p className="text-xs text-slate-700">
                    <strong className="text-slate-900">Training:</strong> {dayPlan.workout}
                  </p>
                  <p className="text-xs text-slate-700">
                    <strong className="text-slate-900">Meals:</strong> {dayPlan.meals}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Included Free Benefits */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-1.5">
          <Utensils className="w-5 h-5 text-emerald-600" />
          <h4 className="text-sm font-black text-slate-900">Naija Meal Guidance</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Practical portion guidance for soups, swallows, rice, and local protein sources.
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-1.5">
          <Dumbbell className="w-5 h-5 text-orange-600" />
          <h4 className="text-sm font-black text-slate-900">Coach Simeon Demos</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Watch Coach Simeon demonstrate every exercise across all 15 daily training sections.
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-1.5">
          <HeartHandshake className="w-5 h-5 text-sky-600" />
          <h4 className="text-sm font-black text-slate-900">Always Open Access</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            Every routine, form guide, and daily plan is ready whenever you train.
          </p>
        </div>
      </div>
    </div>
  );
}
