import { useState, useMemo } from 'react';
import { Search, Sparkles, Shuffle, Bookmark, CheckCircle2, ShieldCheck, Dumbbell, Droplets, UtensilsCrossed, Moon, Brain, Quote, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { FitnessTip, TipCategory } from '../types';
import { FITNESS_TIPS, CATEGORY_LABELS, DAILY_CHALLENGES } from '../data/tipsData';
import { TipCard } from './TipCard';
import { speakText, stopSpeaking } from '../utils/audioUtils';
import { AnimatedFitnessModel } from './AnimatedFitnessModel';
import { DailyFitnessGuideView } from './DailyFitnessGuideView';

const DAILY_MOTIVATIONAL_QUOTES: { quote: string; focus: string }[] = [
  {
    quote: 'Discipline builds freedom. Show up on the days your mood says wait—that is where real strength is forged.',
    focus: 'Consistency'
  },
  {
    quote: 'You do not need a perfect week. You need one focused session today, one clean meal next, and steady water in between.',
    focus: 'Daily Progress'
  },
  {
    quote: 'Every controlled rep teaches your body to trust you. Slow the tempo, breathe with intent, and own the movement.',
    focus: 'Form & Control'
  },
  {
    quote: 'Your future physique is being built right now by the habits you repeat quietly when nobody is watching.',
    focus: 'Self-Mastery'
  },
  {
    quote: 'Energy follows action. Ten minutes of honest movement beats two hours of waiting for motivation.',
    focus: 'Momentum'
  },
  {
    quote: 'Respect your recovery as fiercely as your training. Muscles grow when discipline meets deep rest and proper fuel.',
    focus: 'Recovery'
  },
  {
    quote: 'Small upgrades compound fast: drink water first, eat whole food, move your spine, protect your sleep.',
    focus: 'Lifestyle'
  },
  {
    quote: 'Strength is not just what you lift in the gym—it is the patience to stay consistent long enough to see results.',
    focus: 'Patience'
  }
];

interface DailyTipsViewProps {
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  completedChallengeToday: boolean;
  onCompleteChallenge: () => void;
}

export function DailyTipsView({
  favorites,
  onToggleFavorite,
  completedChallengeToday,
  onCompleteChallenge
}: DailyTipsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<TipCategory | 'favorites'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeReadingId, setActiveReadingId] = useState<string | null>(null);
  const [selectedAnimatedExercise, setSelectedAnimatedExercise] = useState<string>('Squat Form Mastery');
  const [quoteIdx, setQuoteIdx] = useState<number>(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    return dayOfYear % DAILY_MOTIVATIONAL_QUOTES.length;
  });
  const activeQuote = DAILY_MOTIVATIONAL_QUOTES[quoteIdx];
  const isReadingQuote = activeReadingId === `quote-${quoteIdx}`;
  const handleReadQuote = () => {
    if (isReadingQuote) {
      stopSpeaking();
      setActiveReadingId(null);
    } else {
      setActiveReadingId(`quote-${quoteIdx}`);
      speakText(`${activeQuote.quote} — Coach Simeon`, () => setActiveReadingId(null));
    }
  };

  // Pick deterministic tip of the day based on current date
  const tipOfTheDay = useMemo(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    const index = dayOfYear % FITNESS_TIPS.length;
    return FITNESS_TIPS[index] || FITNESS_TIPS[0];
  }, []);

  // Pick today's challenge
  const todayChallenge = useMemo(() => {
    const day = new Date().getDay();
    return DAILY_CHALLENGES[day % DAILY_CHALLENGES.length];
  }, []);

  // Filtered tips
  const filteredTips = useMemo(() => {
    return FITNESS_TIPS.filter((tip) => {
      // Category filter
      if (selectedCategory === 'favorites') {
        if (!favorites.includes(tip.id)) return false;
      } else if (selectedCategory !== 'all' && tip.category !== selectedCategory) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = tip.title.toLowerCase().includes(q);
        const matchesSummary = tip.summary.toLowerCase().includes(q);
        const matchesDetail = tip.detailedAdvice.toLowerCase().includes(q);
        const matchesContext = (tip.nigerianContext || '').toLowerCase().includes(q);
        const matchesTags = tip.tags.some((t) => t.toLowerCase().includes(q));
        return matchesTitle || matchesSummary || matchesDetail || matchesContext || matchesTags;
      }

      return true;
    });
  }, [selectedCategory, searchQuery, favorites]);

  const handleRandomTip = () => {
    const randomIndex = Math.floor(Math.random() * FITNESS_TIPS.length);
    const randomTip = FITNESS_TIPS[randomIndex];
    setSelectedCategory('all');
    setSearchQuery('');
    setTimeout(() => {
      const el = document.getElementById(`tip-card-${randomTip.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ring-4', 'ring-emerald-400');
        setTimeout(() => {
          el.classList.remove('ring-4', 'ring-emerald-400');
        }, 2000);
      }
    }, 100);
  };

  const isReadingHero = activeReadingId === tipOfTheDay.id;
  const handleHeroListen = () => {
    if (isReadingHero) {
      stopSpeaking();
      setActiveReadingId(null);
    } else {
      setActiveReadingId(tipOfTheDay.id);
      const text = `Today's featured tip: ${tipOfTheDay.title}. ${tipOfTheDay.summary}. Action step: ${tipOfTheDay.actionItem}`;
      speakText(text, () => setActiveReadingId(null));
    }
  };

  return (
    <div className="space-y-6 w-full mx-auto px-0.5 sm:px-2 py-2">
      {/* 15-Section Daily Fitness Guide */}
      <DailyFitnessGuideView />

      {/* Daily Motivational Quote Card */}
      <section className="rounded-[28px] bg-gradient-to-r from-slate-950 via-slate-900 to-orange-950/90 border border-orange-500/25 p-5 sm:p-6 text-white shadow-md">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2 min-w-0 flex-1">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-orange-400">
              <Quote className="w-3.5 h-3.5" />
              <span>Daily Motivation · {activeQuote.focus}</span>
            </div>
            <blockquote className="text-sm sm:text-lg font-bold leading-relaxed text-white">
              “{activeQuote.quote}”
            </blockquote>
            <p className="text-[11px] font-semibold text-amber-200/90">
              — Coach Simeon
            </p>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setQuoteIdx((i) => (i - 1 + DAILY_MOTIVATIONAL_QUOTES.length) % DAILY_MOTIVATIONAL_QUOTES.length)
              }
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              title="Previous quote"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setQuoteIdx((i) => (i + 1) % DAILY_MOTIVATIONAL_QUOTES.length)
              }
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              title="Next quote"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-bold text-slate-300 tabular-nums pl-1">
              {quoteIdx + 1} / {DAILY_MOTIVATIONAL_QUOTES.length}
            </span>
          </div>
          <button
            type="button"
            onClick={handleReadQuote}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[36px] rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-[11px] font-black uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>{isReadingQuote ? 'Stop' : 'Listen'}</span>
          </button>
        </div>
      </section>

      {/* Vibrant Palette Top Grid: Hero Card + Better Life Habits & Challenge Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        {/* Left: Signature Vibrant Terracotta/Orange Hero Tip Card (col-span-7) */}
        <section 
          id="featured-tip-hero"
          className="lg:col-span-7 bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 rounded-[30px] sm:rounded-[36px] p-5 sm:p-8 text-white relative overflow-hidden shadow-xl shadow-orange-500/20 flex flex-col justify-between"
        >
          <div className="relative z-10">
            <div className="bg-orange-600/30 self-start inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-white/20 backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 mr-1.5 text-amber-200" />
              Today's Naija Tip
            </div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight mb-3 tracking-tight">
              {tipOfTheDay.title}
            </h2>

            <p className="text-sm sm:text-base opacity-95 leading-relaxed mb-4 max-w-xl font-normal">
              {tipOfTheDay.summary}
            </p>

            {/* Action Callout inside Hero */}
            <div className="bg-orange-600/40 border border-white/25 rounded-2xl p-3.5 sm:p-4 mb-5 text-xs sm:text-sm text-white backdrop-blur-xs">
              <span className="font-black text-amber-200 block mb-1 uppercase tracking-wider text-[10px]">Today's Practical Takeaway:</span>
              <p className="font-medium text-white">{tipOfTheDay.actionItem}</p>
            </div>
          </div>

          <div className="relative z-10 mt-auto pt-1 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              id="hero-listen-btn"
              onClick={handleHeroListen}
              className="bg-white text-orange-600 hover:bg-orange-50 px-5 py-2.5 rounded-2xl font-black text-xs sm:text-sm shadow-md transform active:scale-95 transition-all cursor-pointer"
            >
              {isReadingHero ? '⏹ Stop Listening' : '🔊 Listen Aloud'}
            </button>
            <button
              id="hero-favorite-btn"
              onClick={() => onToggleFavorite(tipOfTheDay.id)}
              className="inline-flex items-center px-4 py-2.5 rounded-2xl bg-orange-600/40 hover:bg-orange-600/60 text-white font-bold text-xs sm:text-sm transition-all border border-white/25 shadow-xs cursor-pointer"
            >
              <Bookmark className={`w-4 h-4 mr-1.5 ${favorites.includes(tipOfTheDay.id) ? 'fill-white text-white' : ''}`} />
              {favorites.includes(tipOfTheDay.id) ? 'Saved' : 'Bookmark'}
            </button>
            <span className="text-[11px] font-semibold opacity-90 ml-auto hidden sm:inline">
              🇳🇬 Naija Context
            </span>
          </div>

          {/* Background glowing circles */}
          <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-orange-300 rounded-full blur-3xl opacity-50 pointer-events-none" />
          <div className="absolute top-0 right-1/4 w-48 h-48 bg-amber-200 rounded-full blur-3xl opacity-30 pointer-events-none" />
        </section>

        {/* Right: Better Life Habits & Daily Mini Challenge (col-span-5) */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          {/* Better Life Habits Card */}
          <div className="bg-white rounded-[32px] p-6 shadow-sm flex-1 border border-emerald-100">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2.5 text-slate-900">
              <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
              Better Life Habits
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-4 p-3.5 bg-emerald-50 rounded-2xl transition-colors hover:bg-emerald-100/50">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-lg shadow-sm shrink-0">
                  💧
                </div>
                <div>
                  <p className="font-bold text-sm text-slate-900">Hydrate Early</p>
                  <p className="text-xs text-slate-500">2 glasses of water before coffee or morning rush</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3.5 bg-blue-50 rounded-2xl transition-colors hover:bg-blue-100/50">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-lg shadow-sm shrink-0">
                  🧘
                </div>
                <div>
                  <p className="font-bold text-sm text-slate-900">Mental Pause</p>
                  <p className="text-xs text-slate-500">3 min deep breathing during commute traffic</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3.5 bg-purple-50 rounded-2xl transition-colors hover:bg-purple-100/50">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-lg shadow-sm shrink-0">
                  ☀️
                </div>
                <div>
                  <p className="font-bold text-sm text-slate-900">Catch the Morning Sun</p>
                  <p className="text-xs text-slate-500">15 mins natural sunlight for circadian rhythm & Vitamin D</p>
                </div>
              </div>
            </div>
          </div>

          {/* Daily Mini Challenge Card matching dark accent in design HTML */}
          <div 
            id="daily-challenge-card"
            className="bg-emerald-900 rounded-[32px] p-6 text-white shadow-md relative overflow-hidden"
          >
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-bold uppercase text-xs tracking-widest text-emerald-300">
                Today's Mini Challenge
              </h4>
              <span className="text-[11px] bg-emerald-800 text-emerald-200 px-2.5 py-0.5 rounded-full font-bold">
                {todayChallenge.targetCount}
              </span>
            </div>

            <div className="mb-4">
              <h4 className="text-xl font-bold leading-snug mb-1">
                {todayChallenge.title}
              </h4>
              <p className="text-xs text-emerald-200/90 leading-relaxed font-normal">
                {todayChallenge.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-1">
              <button
                id="complete-challenge-btn"
                onClick={onCompleteChallenge}
                className={`inline-flex items-center px-4 py-2.5 rounded-2xl font-bold text-xs sm:text-sm transition-all shadow-sm ${
                  completedChallengeToday
                    ? 'bg-emerald-700 text-white cursor-default'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 active:scale-98'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 mr-1.5" />
                {completedChallengeToday ? 'Challenge Completed! 🎉' : 'Mark Completed Today'}
              </button>
              <div className="w-11 h-11 bg-emerald-800/80 rounded-2xl flex items-center justify-center text-xl shadow-inner">
                💪
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Search & Filter Controls */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600/70" />
            <input
              id="tips-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tips (e.g. eba, water, pushups, sleep, blood pressure, traffic)..."
              className="w-full pl-10 pr-4 py-3 rounded-2xl border border-emerald-100 bg-white text-slate-900 text-sm focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 shadow-sm placeholder:text-slate-400"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-700 bg-slate-100 px-2 py-1 rounded-md"
              >
                Clear
              </button>
            )}
          </div>

          {/* Surprise Me button */}
          <button
            id="surprise-me-btn"
            onClick={handleRandomTip}
            className="flex items-center justify-center px-5 py-3 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-900 font-bold text-xs sm:text-sm transition-colors border border-emerald-100 shadow-sm"
          >
            <Shuffle className="w-4 h-4 mr-2 text-emerald-600" />
            Surprise Me / Random Tip
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20'
                : 'bg-white text-slate-700 hover:bg-emerald-50 border border-emerald-100'
            }`}
          >
            All Tips ({FITNESS_TIPS.length})
          </button>

          <button
            onClick={() => setSelectedCategory('favorites')}
            className={`flex items-center px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'favorites'
                ? 'bg-orange-500 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-orange-50 border border-emerald-100'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5 mr-1 fill-current" />
            Saved Bookmarks ({favorites.length})
          </button>

          <button
            onClick={() => setSelectedCategory('nigerian_living')}
            className={`flex items-center px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'nigerian_living'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-emerald-50 border border-emerald-100'
            }`}
          >
            <UtensilsCrossed className="w-3.5 h-3.5 mr-1" />
            Naija Nutrition
          </button>

          <button
            onClick={() => setSelectedCategory('workout')}
            className={`flex items-center px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'workout'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-emerald-50 border border-emerald-100'
            }`}
          >
            <Dumbbell className="w-3.5 h-3.5 mr-1" />
            Workouts
          </button>

          <button
            onClick={() => setSelectedCategory('hydration')}
            className={`flex items-center px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'hydration'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-emerald-50 border border-emerald-100'
            }`}
          >
            <Droplets className="w-3.5 h-3.5 mr-1" />
            Hydration
          </button>

          <button
            onClick={() => setSelectedCategory('sleep_recovery')}
            className={`flex items-center px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'sleep_recovery'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-emerald-50 border border-emerald-100'
            }`}
          >
            <Moon className="w-3.5 h-3.5 mr-1" />
            Sleep & Rest
          </button>

          <button
            onClick={() => setSelectedCategory('mindset')}
            className={`flex items-center px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'mindset'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-emerald-50 border border-emerald-100'
            }`}
          >
            <Brain className="w-3.5 h-3.5 mr-1" />
            Mindset
          </button>

          <button
            onClick={() => setSelectedCategory('mythbusters')}
            className={`flex items-center px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'mythbusters'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-rose-50 border border-emerald-100'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 mr-1" />
            Myth Busters
          </button>
        </div>
      </div>

      {/* Workout Form Animated Model Spotlight */}
      {selectedCategory === 'workout' && (
        <div className="bg-white rounded-3xl p-6 border border-emerald-200 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-emerald-700 block">
                Animated Exercise Form Lab
              </span>
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                Coach Simeon's Visual Technique Guide
              </h3>
            </div>

            {/* Quick Movement Switcher */}
            <div className="flex flex-wrap gap-1.5">
              {['Squat Form Mastery', 'Push-Up Cadence', 'Bent-Over Row', 'Overhead Press', 'Core Plank'].map((move) => (
                <button
                  key={move}
                  onClick={() => setSelectedAnimatedExercise(move)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedAnimatedExercise === move
                      ? 'bg-emerald-500 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {move}
                </button>
              ))}
            </div>
          </div>

          <AnimatedFitnessModel
            exerciseId={{
              'Squat Form Mastery': 'lab-squat-mastery',
              'Push-Up Cadence': 'lab-pushup-cadence',
              'Bent-Over Row': 'lab-bentover-row',
              'Overhead Press': 'lab-overhead-press',
              'Core Plank': 'lab-core-plank'
            }[selectedAnimatedExercise]}
            exerciseName={selectedAnimatedExercise}
            focusMuscles="Primary & Stabilizer Muscle Chains"
          />
        </div>
      )}

      {/* Tips Counter and Info */}
      <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-1">
        <span>Showing <strong className="text-emerald-700">{filteredTips.length}</strong> health & fitness {filteredTips.length === 1 ? 'tip' : 'tips'}</span>
        {selectedCategory !== 'all' && (
          <button
            onClick={() => setSelectedCategory('all')}
            className="text-emerald-600 hover:text-emerald-800 hover:underline font-bold"
          >
            Reset filter
          </button>
        )}
      </div>

      {/* Grid of Tips */}
      {filteredTips.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTips.map((tip) => (
            <TipCard
              key={tip.id}
              tip={tip}
              isFavorite={favorites.includes(tip.id)}
              onToggleFavorite={onToggleFavorite}
              activeReadingId={activeReadingId}
              setActiveReadingId={setActiveReadingId}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-500">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black text-slate-900 mb-1">No tips found</h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto mb-5 font-normal">
            We couldn't find any tips matching your search or active filter. Try searching for "water", "protein", or "swallow".
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="px-6 py-3 rounded-2xl bg-emerald-500 text-white text-xs sm:text-sm font-black hover:bg-emerald-600 transition-all shadow-md active:scale-98"
          >
            View All Tips
          </button>
        </div>
      )}
    </div>
  );
}
