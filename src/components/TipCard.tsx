import { useState } from 'react';
import { Bookmark, BookmarkCheck, Volume2, Square, Share2, Check, Sparkles, MapPin, Tag } from 'lucide-react';
import { FitnessTip } from '../types';
import { speakText, stopSpeaking } from '../utils/audioUtils';

interface TipCardProps {
  key?: string;
  tip: FitnessTip;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  activeReadingId: string | null;
  setActiveReadingId: (id: string | null) => void;
}

export function TipCard({
  tip,
  isFavorite,
  onToggleFavorite,
  activeReadingId,
  setActiveReadingId
}: TipCardProps) {
  const [copied, setCopied] = useState(false);
  const isReading = activeReadingId === tip.id;

  const handleSpeak = () => {
    if (isReading) {
      stopSpeaking();
      setActiveReadingId(null);
    } else {
      setActiveReadingId(tip.id);
      const textToRead = `${tip.title}. ${tip.summary}. Here is the detailed advice: ${tip.detailedAdvice}. Today's action step: ${tip.actionItem}`;
      speakText(textToRead, () => {
        setActiveReadingId(null);
      });
    }
  };

  const handleCopy = () => {
    const text = `💡 Simeon Fitness Tip: ${tip.title}\n\n${tip.summary}\n\n👉 Action: ${tip.actionItem}\n\n🇳🇬 Naija Context: ${tip.nigerianContext || ''}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const categoryThemes: Record<string, { bg: string; text: string; border: string }> = {
    nutrition: { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-200' },
    nigerian_living: { bg: 'bg-orange-50', text: 'text-orange-800', border: 'border-orange-200' },
    workout: { bg: 'bg-amber-50', text: 'text-amber-900', border: 'border-amber-200' },
    hydration: { bg: 'bg-sky-50', text: 'text-sky-900', border: 'border-sky-200' },
    sleep_recovery: { bg: 'bg-purple-50', text: 'text-purple-900', border: 'border-purple-200' },
    mindset: { bg: 'bg-blue-50', text: 'text-blue-900', border: 'border-blue-200' },
    mythbusters: { bg: 'bg-rose-50', text: 'text-rose-900', border: 'border-rose-200' }
  };

  const currentTheme = categoryThemes[tip.category] || { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-200' };

  return (
    <div 
      id={`tip-card-${tip.id}`}
      className={`relative flex flex-col justify-between bg-white rounded-[28px] p-6 border transition-all duration-200 shadow-sm hover:shadow-md ${
        isReading ? 'border-emerald-500 ring-4 ring-emerald-500/15' : 'border-emerald-100 hover:border-emerald-200'
      }`}
    >
      <div>
        {/* Top bar: Category + Actions */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-xl text-[11px] font-bold uppercase tracking-wider border ${currentTheme.bg} ${currentTheme.text} ${currentTheme.border}`}>
            {tip.category.replace('_', ' ')}
          </span>

          <div className="flex items-center space-x-1">
            {/* Audio Listen */}
            <button
              id={`read-tip-${tip.id}`}
              onClick={handleSpeak}
              className={`p-2 rounded-xl transition-colors text-xs flex items-center font-bold ${
                isReading 
                  ? 'bg-emerald-500 text-white shadow-xs' 
                  : 'text-slate-500 hover:text-emerald-700 hover:bg-emerald-50'
              }`}
              title={isReading ? 'Stop listening' : 'Listen to this tip (Audio)'}
            >
              {isReading ? (
                <>
                  <Square className="w-3.5 h-3.5 mr-1 fill-current" />
                  <span className="hidden sm:inline text-xs">Stop</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-emerald-600" />
                  <span className="hidden sm:inline ml-1 text-xs">Listen</span>
                </>
              )}
            </button>

            {/* Favorite / Bookmark */}
            <button
              id={`favorite-tip-${tip.id}`}
              onClick={() => onToggleFavorite(tip.id)}
              className={`p-2 rounded-xl transition-colors ${
                isFavorite 
                  ? 'text-orange-500 bg-orange-50' 
                  : 'text-slate-400 hover:text-orange-500 hover:bg-orange-50/50'
              }`}
              title={isFavorite ? 'Remove from saved' : 'Save this tip'}
            >
              {isFavorite ? (
                <BookmarkCheck className="w-4 h-4 fill-orange-500 text-orange-500" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>

            {/* Copy / Share */}
            <button
              id={`copy-tip-${tip.id}`}
              onClick={handleCopy}
              className="p-2 rounded-xl text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
              title="Copy tip to share"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Tip Title */}
        <h3 className="text-lg font-black text-slate-900 mb-2 leading-snug">
          {tip.title}
        </h3>

        {/* Short Summary */}
        <p className="text-sm font-semibold text-slate-700 mb-3 leading-relaxed">
          {tip.summary}
        </p>

        {/* Detailed Advice */}
        <p className="text-xs sm:text-sm text-slate-500 mb-4 leading-relaxed font-normal">
          {tip.detailedAdvice}
        </p>

        {/* Nigerian Context Box */}
        {tip.nigerianContext && (
          <div className="mb-4 p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200/90 text-emerald-950 text-xs leading-relaxed flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-emerald-900 block mb-0.5">Nigeria Real-Life Context:</span>
              {tip.nigerianContext}
            </div>
          </div>
        )}

        {/* Action item block */}
        <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-200/80 text-slate-900 text-xs mb-4">
          <div className="flex items-center text-orange-600 font-extrabold uppercase tracking-wider mb-1 text-[11px]">
            <Sparkles className="w-3.5 h-3.5 mr-1.5 text-orange-500" />
            Action For Today:
          </div>
          <p className="font-semibold text-slate-800">{tip.actionItem}</p>
        </div>
      </div>

      {/* Tags footer */}
      <div className="pt-3 border-t border-emerald-100 flex flex-wrap gap-1.5 items-center">
        <Tag className="w-3 h-3 text-emerald-400 mr-0.5" />
        {tip.tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 font-bold"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
}
