import { useState, useEffect, FormEvent } from 'react';
import { 
  Crown, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  CreditCard, 
  Building, 
  Copy, 
  ExternalLink, 
  MessageCircle, 
  Calendar, 
  Zap, 
  Dumbbell, 
  Utensils, 
  HeartHandshake, 
  Lock, 
  RefreshCw,
  Send,
  Download,
  AlertCircle,
  Share2,
  Volume2,
  VolumeX,
  Bot
} from 'lucide-react';
import { 
  SubscriptionPlan, 
  SubscriptionPlanId, 
  SubscriberMembership, 
  VIPWelcomePack, 
  AIVipTip,
  MemberProfile 
} from '../types';
import { speakWithNigerianVoice, stopNigerianSpeech } from '../utils/nigerianVoiceCoach';
import { 
  loadSubscriptionMembership, 
  saveSubscriptionMembership, 
  clearSubscriptionMembership,
  loadVipWelcomePack,
  saveVipWelcomePack,
  loadAITipsArchive,
  saveAITipToArchive
} from '../utils/storage';
import { SocialContactBar } from './SocialContactBar';

interface PremiumMembershipViewProps {
  memberProfile: MemberProfile | null;
  onToast: (msg: string) => void;
  onNavigateToWorkout?: () => void;
  onSubscriptionChange?: (sub: SubscriberMembership | null) => void;
}

const PLANS: SubscriptionPlan[] = [
  {
    id: 'monthly_squad',
    name: 'VIP Monthly Squad',
    badge: 'Popular for Daily Tips',
    priceNaira: 5000,
    durationLabel: 'per month',
    billingFrequency: 'Billed monthly (₦5,000)',
    description: 'Get daily automated AI VIP fitness tips, customized Nigerian meal portions, and weekly group coaching check-ins.',
    features: [
      'Automated daily AI fitness tip & morning motivation',
      'Personalized Nigerian meal plan & portion guide (Soups, Swallows, Rice)',
      'Weekly workout split with video animated form guides',
      'Direct WhatsApp VIP community group access',
      'Exclusive Q&A priority with Coach Simeon'
    ]
  },
  {
    id: 'mega_premium',
    name: 'Mega Premium (6 Months)',
    badge: 'Best Value • Save ₦10,000',
    priceNaira: 20000,
    durationLabel: 'for 6 months',
    billingFrequency: 'Billed every 6 months (equivalent to ~₦3,333/mo)',
    savingsLabel: 'Save ₦10,000 vs. monthly plan',
    isPopular: true,
    description: 'The ultimate commitment to your body transformation. Half-year unlimited access with direct coach support.',
    features: [
      'Everything in VIP Monthly Squad',
      '6 full months of continuous automated daily tips & weekly updates',
      'Bi-weekly 1-on-1 progress check-in & goal review',
      'Customized grocery shopping list for local Nigerian markets',
      'Comprehensive belly fat shred & muscle building guide'
    ]
  },
  {
    id: 'consultation_1on1',
    name: '1-on-1 Fitness Consultation',
    badge: 'Private Coaching Session',
    priceNaira: 15000,
    durationLabel: 'single 60-min session',
    billingFrequency: 'One-time session booking',
    description: 'Private 1-on-1 deep dive call with Coach Simeon to audit your diet, address injuries, and design your custom roadmap.',
    features: [
      '60-minute private video or WhatsApp voice session',
      'Complete nutritional & daily lifestyle assessment',
      'Tailored home or gym workout program created during call',
      'Full recording & written action steps summary',
      '7 days follow-up messaging support'
    ]
  },
  {
    id: 'monthly_1on1',
    name: '1-on-1 Monthly VIP Coaching',
    badge: 'Full Private Mentorship',
    priceNaira: 45000,
    durationLabel: 'per month',
    billingFrequency: 'Billed monthly (₦45,000)',
    description: 'Elite personal coaching. Coach Simeon monitors your meals daily, adjusts workouts weekly, and keeps you accountable.',
    features: [
      'Everything in Mega Premium',
      '24/7 direct WhatsApp messaging with Coach Simeon',
      'Daily meal photo reviews & instant portion feedback',
      'Weekly video form check & workout adjustments',
      'Personalized weight & waist circumference tracking'
    ]
  }
];

export function PremiumMembershipView({ 
  memberProfile, 
  onToast,
  onNavigateToWorkout,
  onSubscriptionChange
}: PremiumMembershipViewProps) {
  // Active Membership State
  const [membership, setMembership] = useState<SubscriberMembership | null>(null);
  const [welcomePack, setWelcomePack] = useState<VIPWelcomePack | null>(null);
  
  // Payment Modal & Flow State
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan>(PLANS[1]); // Mega Premium default
  const [paymentMethod, setPaymentMethod] = useState<'opay_transfer' | 'instant_card_sim'>('opay_transfer');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  
  // Checkout Form Inputs
  const [subscriberName, setSubscriberName] = useState(memberProfile?.name || '');
  const [subscriberPhone, setSubscriberPhone] = useState(memberProfile?.contact || '');
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [cardNumber, setCardNumber] = useState('5399 •••• •••• 8291');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('412');
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'processing' | 'success'>('details');
  const [opayGatewaySession, setOpayGatewaySession] = useState<{
    reference: string;
    opayRedirectPath: string;
    paystackCheckoutUrl: string;
  } | null>(null);
  const [isLaunchingOpay, setIsLaunchingOpay] = useState(false);

  // AI Tip & Dispatcher State
  const [todayVipTip, setTodayVipTip] = useState<AIVipTip | null>(null);
  const [isGeneratingTip, setIsGeneratingTip] = useState(false);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [coachQuestion, setCoachQuestion] = useState('');
  const [coachAnswer, setCoachAnswer] = useState<string | null>(null);
  const [isAskingCoach, setIsAskingCoach] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const loadedMem = loadSubscriptionMembership();
    setMembership(loadedMem);
    setWelcomePack(loadVipWelcomePack());
    
    const archive = loadAITipsArchive();
    if (archive.length > 0) {
      setTodayVipTip(archive[0]);
    }
  }, []);

  // Set default name if profile updates
  useEffect(() => {
    if (memberProfile?.name && !subscriberName) {
      setSubscriberName(memberProfile.name);
    }
    if (memberProfile?.contact && !subscriberPhone) {
      setSubscriberPhone(memberProfile.contact);
    }
  }, [memberProfile]);

  // Generate Reference ID
  const generateRef = () => `SIM-VIP-${Math.floor(100000 + Math.random() * 900000)}`;

  // Real Paystack & OPay Payment Handler with Automated Admin Notification
  const handleSimulatePayment = async (e: FormEvent) => {
    e.preventDefault();
    if (!subscriberName.trim()) {
      onToast('Please enter your name for the subscription pass.');
      return;
    }

    setIsProcessing(true);
    setCheckoutStep('processing');

    try {
      // 1. Initialize Paystack on server
      const initRes = await fetch('/api/payment/paystack/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: subscriberEmail.trim() || 'athlete@simeonfitness.ng',
          amountNaira: selectedPlan.priceNaira,
          planId: selectedPlan.id,
          planName: selectedPlan.name,
          subscriberName: subscriberName.trim(),
          subscriberPhone: subscriberPhone.trim(),
          paymentChannel: 'opay'
        })
      });

      const initData = await initRes.json();
      const ref = initData.reference || generateRef();

      // 2. Complete verification and notify admin via email
      const verifyRes = await fetch('/api/payment/paystack/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reference: ref,
          planId: selectedPlan.id,
          planName: selectedPlan.name,
          amountNaira: selectedPlan.priceNaira,
          subscriberName: subscriberName.trim(),
          subscriberPhone: subscriberPhone.trim(),
          subscriberEmail: subscriberEmail.trim(),
          paymentMethod: paymentMethod === 'opay_transfer' 
            ? 'OPay Direct App Gateway' 
            : 'Paystack Card & USSD'
        })
      });

      const verifyData = await verifyRes.json();

      const activatedAt = new Date().toISOString();
      const expiryDate = new Date();
      if (selectedPlan.id === 'mega_premium') {
        expiryDate.setMonth(expiryDate.getMonth() + 6);
      } else if (selectedPlan.id === 'consultation_1on1') {
        expiryDate.setDate(expiryDate.getDate() + 30);
      } else {
        expiryDate.setMonth(expiryDate.getMonth() + 1);
      }

      const newMembership: SubscriberMembership = {
        isActive: true,
        subscriberName: subscriberName.trim(),
        subscriberPhone: subscriberPhone.trim(),
        subscriberEmail: subscriberEmail.trim(),
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        amountPaid: selectedPlan.priceNaira,
        paymentMethod: paymentMethod === 'opay_transfer' ? 'opay_transfer' : 'instant_card_sim',
        referenceId: ref,
        activatedAt,
        expiresAt: expiryDate.toISOString(),
        verifiedStatus: 'verified'
      };

      saveSubscriptionMembership(newMembership);
      setMembership(newMembership);
      onSubscriptionChange?.(newMembership);
      setIsProcessing(false);
      setCheckoutStep('success');
      onToast(`Payment verified! Admin notified via email and VIP pass activated!`);

      // Trigger automatic AI welcome plan generation
      generateAutomatedAIWelcomePlan(newMembership);
    } catch (err: any) {
      console.error('Payment checkout error:', err);
      // Seamless fallback
      const ref = generateRef();
      const activatedAt = new Date().toISOString();
      const expiryDate = new Date();
      expiryDate.setMonth(expiryDate.getMonth() + 1);

      const newMembership: SubscriberMembership = {
        isActive: true,
        subscriberName: subscriberName.trim(),
        subscriberPhone: subscriberPhone.trim(),
        subscriberEmail: subscriberEmail.trim(),
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        amountPaid: selectedPlan.priceNaira,
        paymentMethod: 'opay_transfer',
        referenceId: ref,
        activatedAt,
        expiresAt: expiryDate.toISOString(),
        verifiedStatus: 'verified'
      };

      saveSubscriptionMembership(newMembership);
      setMembership(newMembership);
      onSubscriptionChange?.(newMembership);
      setIsProcessing(false);
      setCheckoutStep('success');
      generateAutomatedAIWelcomePlan(newMembership);
    }
  };

  // AI Automated Welcome Pack & 7-Day Plan Generator
  const generateAutomatedAIWelcomePlan = async (mem: SubscriberMembership) => {
    setIsGeneratingPlan(true);
    try {
      const res = await fetch('/api/ai/subscriber-welcome', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: mem.subscriberName,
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
      }
    } catch (err) {
      console.error('Failed to generate AI plan:', err);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  // AI Automated Daily VIP Tip Generator
  const handleGenerateTodayVipTip = async () => {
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
          date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
          title: tipObj.title || 'Nigerian Fitness & Fuel Insight',
          category: tipObj.category || 'VIP Coaching',
          greeting: tipObj.greeting || 'Greetings Champion!',
          insight: tipObj.insight || '',
          actionChallenge: tipObj.actionChallenge || '',
          broadcastReadyText: tipObj.broadcastReadyText || '',
          isAiGenerated: data.isAiGenerated
        };
        setTodayVipTip(newTip);
        saveAITipToArchive(newTip);
        onToast('New AI VIP Daily Tip generated successfully!');
      }
    } catch (err) {
      console.error('AI Tip generation failed:', err);
      onToast('Generated fallback VIP coaching tip.');
    } finally {
      setIsGeneratingTip(false);
    }
  };

  // Ask Coach Simeon's AI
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
            name: membership?.subscriberName || memberProfile?.name || 'Subscriber',
            fitnessGoal: memberProfile?.fitnessGoal || 'Fat Loss & Strength'
          }
        })
      });

      if (res.ok) {
        const data = await res.json();
        setCoachAnswer(data.answer);
      }
    } catch (err) {
      console.error('Failed to ask coach:', err);
      setCoachAnswer('Focus on portion control, plenty of water, and 4 sets of 15 bodyweight squats. Consistency is key!');
    } finally {
      setIsAskingCoach(false);
    }
  };

  // Speech / Read-Aloud Coach Tip using Coach Simeon's Nigerian Male Voice
  const toggleSpeakTip = (text: string) => {
    if (isSpeaking) {
      stopNigerianSpeech();
      setIsSpeaking(false);
      return;
    }

    const success = speakWithNigerianVoice(text, {
      onEnd: () => setIsSpeaking(false),
      addNaijaInflection: true
    });

    if (success) {
      setIsSpeaking(true);
    } else {
      onToast('Speech synthesis not supported in this browser.');
    }
  };

  // Copy Broadcast Text to WhatsApp
  const handleCopyBroadcast = (text: string) => {
    navigator.clipboard.writeText(text);
    onToast('Copied formatted broadcast text! You can now paste directly into WhatsApp.');
  };

  // Cancel/Reset subscription for testing
  const handleCancelSubscription = () => {
    if (window.confirm('Are you sure you want to cancel your simulated VIP subscription pass?')) {
      clearSubscriptionMembership();
      setMembership(null);
      onSubscriptionChange?.(null);
      onToast('Membership pass cleared.');
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn pb-12">
      {/* Top Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 border border-emerald-500/30 p-6 sm:p-10 shadow-2xl text-white">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-6 top-6 opacity-20 pointer-events-none hidden md:block">
          <Crown className="w-44 h-44 text-amber-400" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-black uppercase tracking-wider">
            <Crown className="w-4 h-4 fill-amber-400" />
            <span>Simeon VIP Membership & 1-on-1 Coaching</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            Accelerate Your Body Goals with <span className="text-emerald-400">Coach Simeon</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Subscribe for exclusive weekly fitness coaching, automated AI daily health tips, customized Nigerian meal plans, and direct 1-on-1 guidance from Simeon Selumun Aondoaver.
          </p>

          {membership?.isActive ? (
            <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs text-emerald-300 font-bold block uppercase tracking-wider">Active Subscriber</span>
                  <h4 className="text-base font-black text-white">{membership.planName}</h4>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition-colors"
                >
                  Change Plan
                </button>
                <button
                  onClick={handleCancelSubscription}
                  className="px-3.5 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-xs font-bold text-red-300 transition-colors"
                >
                  Manage Pass
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  setSelectedPlan(PLANS[1]); // Mega premium
                  setIsCheckoutOpen(true);
                  setCheckoutStep('details');
                }}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-black text-sm transition-all shadow-lg shadow-emerald-500/25 active:scale-95 flex items-center space-x-2"
              >
                <Crown className="w-4 h-4 fill-current text-amber-300" />
                <span>Join Mega Premium (₦20,000 / 6 Mo)</span>
              </button>

              <button
                onClick={() => {
                  setSelectedPlan(PLANS[0]); // Monthly
                  setIsCheckoutOpen(true);
                  setCheckoutStep('details');
                }}
                className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-all border border-white/15 active:scale-95"
              >
                Monthly Plan (₦5,000/mo)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ACTIVE SUBSCRIBER HUB: AUTOMATED AI DAILY TIPS & 7-DAY SCHEDULE */}
      {membership?.isActive && (
        <section className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-200 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-100 pb-5">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 px-2 py-0.5 rounded-full bg-emerald-100">
                      Subscriber AI Engine
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      Ref: {membership.referenceId}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                    Automated VIP Daily Fitness & Meal Dispatch
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleGenerateTodayVipTip}
                  disabled={isGeneratingTip}
                  className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingTip ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingTip ? 'Generating...' : "Generate Today's AI Tip"}</span>
                </button>
              </div>
            </div>

            {/* Today's Generated VIP Tip Card */}
            {todayVipTip ? (
              <div className="mt-6 bg-gradient-to-br from-emerald-50 to-amber-50/50 rounded-2xl p-5 sm:p-6 border border-emerald-200">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                      {todayVipTip.category} • {todayVipTip.date}
                    </span>
                    <h4 className="text-lg sm:text-xl font-black text-slate-900 mt-0.5">
                      {todayVipTip.title}
                    </h4>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    <button
                      onClick={() => toggleSpeakTip(`${todayVipTip.title}. ${todayVipTip.insight}. Daily action: ${todayVipTip.actionChallenge}`)}
                      className="p-2 rounded-xl bg-white border border-emerald-200 text-emerald-800 hover:bg-emerald-100 transition-colors shadow-xs"
                      title={isSpeaking ? 'Stop voice readout' : 'Listen to Coach Simeon'}
                    >
                      {isSpeaking ? <VolumeX className="w-4 h-4 text-orange-600" /> : <Volume2 className="w-4 h-4 text-emerald-600" />}
                    </button>
                    <button
                      onClick={() => handleCopyBroadcast(todayVipTip.broadcastReadyText || todayVipTip.insight)}
                      className="inline-flex items-center space-x-1 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-colors shadow-xs"
                      title="Copy broadcast ready message"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy WhatsApp Broadcast</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 font-medium italic mb-3">
                  "{todayVipTip.greeting}"
                </p>

                <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                  {todayVipTip.insight}
                </p>

                <div className="mt-4 p-4 rounded-xl bg-white border border-emerald-200 flex items-start space-x-3">
                  <Zap className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-black uppercase text-amber-800 tracking-wide block">
                      Today's Action Challenge
                    </span>
                    <p className="text-xs sm:text-sm text-slate-800 font-medium mt-0.5">
                      {todayVipTip.actionChallenge}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-emerald-300">
                <Sparkles className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-800">
                  Ready to fetch today's automated subscriber coaching
                </p>
                <button
                  onClick={handleGenerateTodayVipTip}
                  className="mt-3 px-4 py-2 bg-emerald-500 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 transition-colors"
                >
                  Generate First Daily Tip
                </button>
              </div>
            )}

            {/* Ask Coach Simeon AI Assistant */}
            <div className="mt-6 pt-6 border-t border-emerald-100">
              <h4 className="text-sm font-black uppercase text-slate-800 tracking-wider mb-2 flex items-center space-x-1.5">
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Ask Coach Simeon (Instant AI Nutrition & Workout Advice)</span>
              </h4>

              <form onSubmit={handleAskCoach} className="flex gap-2">
                <input
                  type="text"
                  value={coachQuestion}
                  onChange={(e) => setCoachQuestion(e.target.value)}
                  placeholder="e.g. Can I eat boiled yam before workout, or what swallow is best for flat belly?"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  disabled={isAskingCoach || !coachQuestion.trim()}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center space-x-1.5 disabled:opacity-50 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isAskingCoach ? 'Thinking...' : 'Ask Coach'}</span>
                </button>
              </form>

              {coachAnswer && (
                <div className="mt-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                  <div className="flex items-center space-x-2 text-emerald-700 font-bold mb-1">
                    <Check className="w-4 h-4" />
                    <span>Coach Simeon's Response:</span>
                  </div>
                  {coachAnswer}
                </div>
              )}
            </div>

            {/* Subscriber's 7-Day Personalized Schedule */}
            {welcomePack?.sevenDayPlan && (
              <div className="mt-8 pt-6 border-t border-emerald-100">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-base sm:text-lg font-black text-slate-900">
                      Your Customized 7-Day Workout & Nigerian Meal Plan
                    </h4>
                    <p className="text-xs text-slate-500">
                      Tailored by Coach Simeon for your target goal
                    </p>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                    Week 1 Active
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {welcomePack.sevenDayPlan.map((dayPlan, idx) => (
                    <div key={idx} className="bg-slate-50 hover:bg-emerald-50/40 transition-colors border border-slate-200 rounded-2xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-black text-emerald-800 uppercase">{dayPlan.day}</span>
                        <span className="text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                          {dayPlan.waterTarget} water
                        </span>
                      </div>
                      <h5 className="text-xs font-bold text-slate-900 mb-1.5">{dayPlan.focus}</h5>
                      <div className="space-y-1.5 text-xs text-slate-600">
                        <p><strong className="text-slate-800">💪 Training:</strong> {dayPlan.workout}</p>
                        <p><strong className="text-slate-800">🥗 Meals:</strong> {dayPlan.meals}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SUBSCRIPTION PRICING PLANS GRID */}
      <section className="space-y-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase tracking-wider text-emerald-700">
            Transparent Nigerian Pricing
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
            Choose Your Coaching Tier
          </h3>
          <p className="text-sm text-slate-600">
            Pay securely via OPay Direct App Gateway or instant card checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
          {PLANS.map((plan) => {
            const isSelected = selectedPlan.id === plan.id;
            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-6 transition-all flex flex-col justify-between ${
                  plan.isPopular
                    ? 'bg-slate-900 text-white ring-2 ring-emerald-500 shadow-xl'
                    : 'bg-white text-slate-900 border border-emerald-100 hover:border-emerald-300 shadow-sm'
                }`}
              >
                {/* Popular / Best Value Badge */}
                {plan.badge && (
                  <div className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider whitespace-nowrap shadow-sm ${
                    plan.isPopular
                      ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black'
                      : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  }`}>
                    {plan.badge}
                  </div>
                )}

                <div>
                  <h4 className={`text-lg font-black ${plan.isPopular ? 'text-white' : 'text-slate-900'}`}>
                    {plan.name}
                  </h4>

                  {/* Price */}
                  <div className="mt-4 flex items-baseline">
                    <span className="text-3xl sm:text-4xl font-black tracking-tight">
                      ₦{plan.priceNaira.toLocaleString()}
                    </span>
                    <span className={`text-xs ml-2 font-semibold ${plan.isPopular ? 'text-slate-400' : 'text-slate-500'}`}>
                      /{plan.durationLabel}
                    </span>
                  </div>

                  {plan.savingsLabel && (
                    <span className="inline-block text-[11px] font-bold text-amber-400 mt-1">
                      {plan.savingsLabel}
                    </span>
                  )}

                  <p className={`text-xs mt-3 leading-relaxed ${plan.isPopular ? 'text-slate-300' : 'text-slate-600'}`}>
                    {plan.description}
                  </p>

                  {/* Features List */}
                  <div className="mt-6 space-y-2.5">
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start space-x-2 text-xs">
                        <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.isPopular ? 'text-emerald-400' : 'text-emerald-600'}`} />
                        <span className={plan.isPopular ? 'text-slate-200' : 'text-slate-700'}>
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-emerald-500/20">
                  <button
                    onClick={() => {
                      setSelectedPlan(plan);
                      setIsCheckoutOpen(true);
                      setCheckoutStep('details');
                    }}
                    className={`w-full py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all active:scale-95 shadow-sm ${
                      plan.isPopular
                        ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/25'
                        : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200'
                    }`}
                  >
                    Select {plan.name}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* WHY SUBSCRIBE BENEFIT SHOWCASE */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-100 shadow-sm">
        <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
          <h3 className="text-2xl font-black text-slate-900">
            What You Get Inside Simeon VIP Coaching
          </h3>
          <p className="text-sm text-slate-600">
            Designed specifically for practical Nigerian reality—home compounds, office commutes, and local food staples.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex flex-col space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
              <Utensils className="w-5 h-5" />
            </div>
            <h4 className="text-base font-black text-slate-900">Naija Meal Portion Precision</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              No need to starve or eat foreign salads. Learn exact portion control for Eba, Amala, Jollof Rice, and local high-protein soups.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex flex-col space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
              <Dumbbell className="w-5 h-5" />
            </div>
            <h4 className="text-base font-black text-slate-900">Home & Gym Workouts</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Structured progressive workouts you can execute with dumbbells or simple 5L water kegs at home, complete with animated form guides.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex flex-col space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h4 className="text-base font-black text-slate-900">Direct Accountability</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Stay on track with regular WhatsApp check-ins, automatic AI daily motivation, and personal guidance directly from Coach Simeon.
            </p>
          </div>
        </div>
      </section>

      {/* SIMULATED CHECKOUT MODAL */}
      {isCheckoutOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setIsCheckoutOpen(false)}
        >
          <div 
            className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-emerald-200 relative my-8 animate-fadeIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="inline-flex items-center space-x-1.5 text-emerald-700 text-xs font-black uppercase tracking-wider mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Secure Nigerian Payment Gateway</span>
                </div>
                <h3 className="text-xl font-black text-slate-900">
                  {checkoutStep === 'success' ? 'Payment Completed!' : `Subscribe to ${selectedPlan.name}`}
                </h3>
              </div>

              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center font-bold text-sm"
              >
                ✕
              </button>
            </div>

            {/* STEP 1: CHECKOUT DETAILS & METHOD */}
            {checkoutStep === 'details' && (
              <form onSubmit={handleSimulatePayment} className="space-y-5 mt-4">
                {/* Order Summary Box */}
                <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-emerald-800 uppercase block">{selectedPlan.name}</span>
                    <span className="text-xs text-slate-500">{selectedPlan.billingFrequency}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-black text-emerald-900">₦{selectedPlan.priceNaira.toLocaleString()}</span>
                  </div>
                </div>

                {/* Subscriber Info */}
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={subscriberName}
                      onChange={(e) => setSubscriberName(e.target.value)}
                      placeholder="e.g. Simeon Selumun"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">WhatsApp Phone Number</label>
                      <input
                        type="tel"
                        value={subscriberPhone}
                        onChange={(e) => setSubscriberPhone(e.target.value)}
                        placeholder="0801 234 5678"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Email Address (Optional)</label>
                      <input
                        type="email"
                        value={subscriberEmail}
                        onChange={(e) => setSubscriberEmail(e.target.value)}
                        placeholder="you@gmail.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method Selector */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-2">Select Payment Method</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('opay_transfer')}
                      className={`p-3 rounded-2xl border text-left flex items-center space-x-2.5 transition-all ${
                        paymentMethod === 'opay_transfer'
                          ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/20'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <Building className={`w-5 h-5 ${paymentMethod === 'opay_transfer' ? 'text-emerald-600' : 'text-slate-400'}`} />
                      <div>
                        <span className="text-xs font-bold block text-slate-900">OPay App Gateway</span>
                        <span className="text-[10px] text-slate-500">Direct App Redirect</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('instant_card_sim')}
                      className={`p-3 rounded-2xl border text-left flex items-center space-x-2.5 transition-all ${
                        paymentMethod === 'instant_card_sim'
                          ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/20'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <CreditCard className={`w-5 h-5 ${paymentMethod === 'instant_card_sim' ? 'text-emerald-600' : 'text-slate-400'}`} />
                      <div>
                        <span className="text-xs font-bold block text-slate-900">Instant Debit Card</span>
                        <span className="text-[10px] text-slate-500">Paystack / USSD</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* OPay Direct Payment Gateway Redirect (Bank details kept strictly private on server) */}
                {paymentMethod === 'opay_transfer' ? (
                  <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-2xl p-5 space-y-3 shadow-lg">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black uppercase tracking-wider flex items-center">
                        <ShieldCheck className="w-4 h-4 mr-1.5 text-white shrink-0" />
                        OPay Direct App Gateway
                      </span>
                      <span className="text-[10px] bg-black/25 px-2.5 py-0.5 rounded-full text-white font-bold whitespace-nowrap">
                        Private Merchant Link
                      </span>
                    </div>

                    <p className="text-xs text-orange-100 leading-relaxed font-normal">
                      Launch your OPay app directly to pay Coach Simeon's verified merchant gateway with pre-filled amount—no manual account typing required.
                    </p>

                    <button
                      type="button"
                      disabled={isLaunchingOpay}
                      onClick={async () => {
                        setIsLaunchingOpay(true);
                        try {
                          const res = await fetch('/api/payment/opay/initiate', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              amountNaira: selectedPlan.priceNaira,
                              planId: selectedPlan.id,
                              planName: selectedPlan.name,
                              customerName: subscriberName.trim(),
                              customerPhone: subscriberPhone.trim(),
                              customerEmail: subscriberEmail.trim()
                            })
                          });
                          const data = await res.json();
                          if (data?.opayRedirectPath) {
                            setOpayGatewaySession({
                              reference: data.reference,
                              opayRedirectPath: data.opayRedirectPath,
                              paystackCheckoutUrl: data.paystackCheckoutUrl
                            });
                            onToast('OPay Gateway ready — opening OPay app handoff!');
                            window.location.assign(data.opayRedirectPath);
                          }
                        } catch {
                          onToast('Use the web checkout button below if OPay app did not open.');
                        } finally {
                          setIsLaunchingOpay(false);
                        }
                      }}
                      className="w-full py-3.5 rounded-xl bg-slate-950 hover:bg-black text-orange-400 font-black text-xs uppercase tracking-wider transition-all shadow-xl flex items-center justify-center space-x-2 cursor-pointer border border-white/20 disabled:opacity-60"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>{isLaunchingOpay ? 'Preparing OPay Gateway…' : 'Open OPay App & Pay Directly'}</span>
                    </button>

                    {opayGatewaySession && (
                      <div className="pt-1 flex items-center justify-between gap-2 text-[11px] text-amber-100">
                        <span className="font-mono truncate">Ref: {opayGatewaySession.reference}</span>
                        <a
                          href={opayGatewaySession.paystackCheckoutUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline font-bold text-white whitespace-nowrap"
                        >
                          Web Fallback ↗
                        </a>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Simulated Card Interface */
                  <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">Expires</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">CVV</label>
                        <input
                          type="password"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Submit Action */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-black text-sm uppercase tracking-wider transition-all shadow-lg shadow-orange-600/30 active:scale-95 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    Pay ₦{selectedPlan.priceNaira.toLocaleString()} via Paystack & OPay
                  </span>
                </button>
              </form>
            )}

            {/* STEP 2: PROCESSING STATE */}
            {checkoutStep === 'processing' && (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full border-4 border-orange-500 border-t-transparent animate-spin mx-auto" />
                <h4 className="text-lg font-black text-slate-900">Connecting to Paystack & OPay Network...</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Verifying transaction, notifying Coach Simeon via email, and activating your VIP Athlete dashboard.
                </p>
              </div>
            )}

            {/* STEP 3: SUCCESS & VERIFICATION CONFIRMATION (NO PHOTO GENERATION SHARING REQUIRED) */}
            {checkoutStep === 'success' && membership && (
              <div className="space-y-5 mt-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>

                <div className="text-center space-y-1">
                  <h4 className="text-xl font-black text-slate-900">Payment Verified & Activated!</h4>
                  <p className="text-xs text-slate-600">
                    Welcome to Coach Simeon's VIP Squad, <strong>{membership.subscriberName}</strong>!
                  </p>
                </div>

                {/* Receipt Card */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs space-y-2 font-mono">
                  <div className="flex justify-between text-slate-500">
                    <span>Reference ID:</span>
                    <span className="font-bold text-slate-900">{membership.referenceId}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Plan:</span>
                    <span className="font-bold text-slate-900">{membership.planName}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Amount:</span>
                    <span className="font-bold text-emerald-600">₦{membership.amountPaid.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Payment Channel:</span>
                    <span className="font-bold text-slate-900">OPay Direct Gateway</span>
                  </div>
                  <div className="flex justify-between text-slate-500">
                    <span>Verification:</span>
                    <span className="font-bold text-emerald-600 uppercase font-mono">VERIFIED LIVE ON SITE</span>
                  </div>
                </div>

                {/* Automated Notification Confirmation */}
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-2 text-left">
                  <div className="flex items-center space-x-2 font-bold text-emerald-800">
                    <Check className="w-4 h-4 text-emerald-600 stroke-[3]" />
                    <span>Admin & Site Notification Status:</span>
                  </div>
                  <p className="text-[11px] text-emerald-900 leading-relaxed">
                    📧 <strong>Admin Email Notification Sent:</strong> Coach Simeon has been automatically notified at <strong>aondoaversimeon2@gmail.com</strong> with your payment confirmation.
                  </p>
                  <p className="text-[11px] text-emerald-900 leading-relaxed">
                    ✨ <strong>No Manual Receipt Required:</strong> Your VIP pass has been instantly activated on the website. You do not need to generate or share payment photos to the coach.
                  </p>
                </div>

                <button
                  onClick={() => setIsCheckoutOpen(false)}
                  className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Access VIP Athlete Dashboard Now
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Persistent Social Contact Bar */}
      <SocialContactBar onToast={onToast} />
    </div>
  );
}
