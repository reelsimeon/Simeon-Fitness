import { useState } from 'react';
import { 
  Share2, 
  Copy, 
  Check, 
  MessageCircle, 
  Twitter, 
  QrCode, 
  Sparkles, 
  Heart, 
  ExternalLink,
  Users
} from 'lucide-react';
import appIconImg from '../assets/images/simeon_fitness_icon_1788605387289.jpg';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSignUp: () => void;
}

export function ShareModal({ isOpen, onClose, onOpenSignUp }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  if (!isOpen) return null;

  const appUrl = window.location.href;
  const shareTitle = "Simeon Fitness - Daily Health, Home Workouts & Nutrition | Nigeria";
  const shareMessage = `Hey! Check out Simeon Fitness Nigeria 🇳🇬. Access free daily health tips, quick home workouts with interactive timers, Nigerian food & portion guides, and tropical hydration calculators. Join me to live healthy and fit!`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareMessage,
          url: appUrl,
        });
      } catch (err) {
        console.log('Share canceled or failed', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareMessage}\n\n👉 Open App: ${appUrl}`)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareMessage)}&url=${encodeURIComponent(appUrl)}`;

  // QR Code generator URL using public standard API
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(appUrl)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="max-w-md w-full p-6 sm:p-8 rounded-[36px] bg-white border border-emerald-100 shadow-2xl space-y-6 animate-scale-up">
        {/* Modal Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-md border border-emerald-200">
              <img
                src={appIconImg}
                alt="Simeon Fitness Icon"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900 leading-tight">
                Share Simeon Fitness
              </h3>
              <span className="text-xs text-emerald-600 font-bold">
                🇳🇬 Spread Good Health & Vitality
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-sm"
          >
            ✕
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
          Invite friends, gym buddies, and family to train with Simeon Fitness. They can sign up optionally to save their personal fitness goals and receive custom daily tips!
        </p>

        {/* Share Action Buttons */}
        <div className="space-y-3">
          {/* WhatsApp Share (Prime for Nigeria) */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center px-4 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-sm shadow-md transition-all active:scale-98"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Share via WhatsApp
          </a>

          {/* Native Share or Copy */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleNativeShare}
              className="flex items-center justify-center px-4 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm active:scale-98"
            >
              <Share2 className="w-4 h-4 mr-1.5" />
              Direct Share
            </button>

            <button
              onClick={handleCopyLink}
              className="flex items-center justify-center px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider transition-all active:scale-98 border border-slate-200"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-1.5 text-emerald-600" />
                  Link Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-1.5" />
                  Copy Link
                </>
              )}
            </button>
          </div>

          <button
            onClick={() => setShowQr(!showQr)}
            className="w-full flex items-center justify-center px-4 py-2.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold text-xs transition-colors border border-emerald-100"
          >
            <QrCode className="w-4 h-4 mr-2 text-emerald-600" />
            {showQr ? 'Hide QR Code' : 'Show Friend QR Code Scanner'}
          </button>
        </div>

        {/* QR Code Container */}
        {showQr && (
          <div className="p-4 rounded-3xl bg-slate-50 border border-slate-200 text-center space-y-2 animate-fade-in">
            <div className="w-44 h-44 mx-auto p-2 bg-white rounded-2xl shadow-sm border border-slate-200">
              <img
                src={qrCodeUrl}
                alt="App QR Code"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Have friends scan this with their phone camera to instantly open Simeon Fitness!
            </p>
          </div>
        )}

        {/* Optional Sign Up Promotion for Friends */}
        <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-black uppercase text-orange-900 block">
              Friends can sign up optional:
            </span>
            <span className="text-xs text-orange-950 font-normal">
              Register member profile to get personalized tips from Simeon.
            </span>
          </div>
          <button
            onClick={() => {
              onClose();
              onOpenSignUp();
            }}
            className="px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs shrink-0 transition-colors shadow-xs"
          >
            Join Squad
          </button>
        </div>
      </div>
    </div>
  );
}
