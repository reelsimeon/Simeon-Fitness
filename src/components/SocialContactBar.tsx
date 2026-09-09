import { useState } from 'react';
import { Mail, Check, Copy, ExternalLink, MessageCircle, Heart } from 'lucide-react';

interface SocialContactBarProps {
  variant?: 'floating' | 'embedded' | 'footer';
  className?: string;
  onToast?: (msg: string) => void;
}

export function SocialContactBar({ 
  variant = 'embedded', 
  className = '',
  onToast 
}: SocialContactBarProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const socials = [
    {
      id: 'facebook',
      name: 'Facebook',
      handle: '@reelsimeon',
      url: 'https://facebook.com/reelsimeon',
      color: 'bg-[#1877F2]/10 text-[#1877F2] border-[#1877F2]/20 hover:bg-[#1877F2]/20',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      handle: '@reelsimeon',
      url: 'https://tiktok.com/@reelsimeon',
      color: 'bg-black/10 text-slate-900 border-black/20 hover:bg-black/20',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
        </svg>
      )
    },
    {
      id: 'telegram',
      name: 'Telegram',
      handle: '@reelsimeon',
      url: 'https://t.me/reelsimeon',
      color: 'bg-[#229ED9]/10 text-[#229ED9] border-[#229ED9]/20 hover:bg-[#229ED9]/20',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.832.942z" />
        </svg>
      )
    },
    {
      id: 'email',
      name: 'Direct Email',
      handle: 'aondoaversimeon.business@gmail.com',
      url: 'mailto:aondoaversimeon.business@gmail.com?subject=Inquiry%20from%20Simeon%20Fitness%20App',
      color: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20 hover:bg-emerald-500/20',
      icon: <Mail className="w-4 h-4 text-emerald-600" />
    }
  ];

  const handleCopy = (key: string, text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    onToast?.(`Copied ${label} (${text}) to clipboard!`);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  if (variant === 'floating') {
    return (
      <aside 
        aria-label="Social media quick contacts"
        className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-30 max-w-lg w-[94%] bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-xl border border-emerald-200 flex items-center justify-between gap-2 ${className}`}
      >
        <div className="flex items-center space-x-2 shrink-0">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-black text-slate-800 tracking-tight hidden sm:inline">
            Connect with Coach Simeon:
          </span>
          <span className="text-xs font-black text-slate-800 sm:hidden">
            Connect:
          </span>
        </div>

        <div className="flex items-center space-x-1.5 overflow-x-auto scrollbar-none py-0.5">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-xl border font-bold text-xs flex items-center space-x-1.5 transition-all active:scale-95 ${s.color}`}
              title={`Visit ${s.name} ${s.handle}`}
            >
              {s.icon}
              <span className="hidden md:inline text-[11px]">{s.name}</span>
            </a>
          ))}
        </div>
      </aside>
    );
  }

  return (
    <div className={`bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950 text-white rounded-3xl p-6 sm:p-8 border border-emerald-500/20 shadow-xl ${className}`}>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Left Intro */}
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-wider">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Official Coach Simeon Channels</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            Connect Directly with Coach Simeon
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Follow daily fitness content, watch exercise breakdowns on TikTok & Facebook, join our Telegram updates, or reach out directly for private training inquiries.
          </p>
        </div>

        {/* Action Badge */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center space-x-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 font-bold">
            🇳🇬
          </div>
          <div>
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wide block">Fast Response</span>
            <span className="text-xs text-slate-200 font-medium">Coach Simeon Selumun Aondoaver</span>
          </div>
        </div>
      </div>

      {/* Grid of Social Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
        {socials.map((item) => {
          const isCopied = copiedKey === item.id;
          return (
            <div
              key={item.id}
              className="bg-slate-900/80 border border-white/10 rounded-2xl p-4 flex flex-col justify-between hover:border-emerald-500/40 transition-all group shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0 group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-white leading-tight">{item.name}</h4>
                    <p className="text-xs text-emerald-400 font-mono truncate">{item.handle}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-white/5">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold transition-colors"
                >
                  <span>Open</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <button
                  onClick={() => handleCopy(item.id, item.handle, item.name)}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors"
                  title={`Copy ${item.name} handle`}
                >
                  {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
