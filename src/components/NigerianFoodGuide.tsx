import { useState } from 'react';
import { Utensils, Award, AlertCircle, Info, Sparkles, Check, Search } from 'lucide-react';
import { NIGERIAN_FOOD_GUIDE } from '../data/foodData';
import { FoodGuideItem } from '../types';

export function NigerianFoodGuide() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Proteins', 'Soups & Stews', 'Carbs & Swallows', 'Snacks & Drinks'];

  const filteredFoods = NIGERIAN_FOOD_GUIDE.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        (item.localName && item.localName.toLowerCase().includes(q)) ||
        item.benefits.toLowerCase().includes(q) ||
        item.healthySwapOrTip.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const ratingStyles: Record<string, { badge: string; text: string }> = {
    'Superfood': { badge: 'bg-emerald-100 text-emerald-900 border-emerald-300', text: 'text-emerald-700' },
    'Great Staple': { badge: 'bg-teal-100 text-teal-900 border-teal-300', text: 'text-teal-700' },
    'Eat In Moderation': { badge: 'bg-amber-100 text-amber-900 border-amber-300', text: 'text-amber-700' },
    'Watch Portion': { badge: 'bg-rose-100 text-rose-900 border-rose-300', text: 'text-rose-700' },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Introduction Header */}
      <div className="p-6 sm:p-7 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
        <div className="flex items-center space-x-2.5 mb-1">
          <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
          <h2 className="text-2xl font-black text-slate-900">
            Naija Nutrition & Portion Wisdom
          </h2>
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
            Local & Science-Backed
          </span>
        </div>
        <p className="text-sm text-slate-500 font-normal">
          Eat wholesome Nigerian foods without sacrificing health or muscle gains. Here is how to master local nutrition.
        </p>
      </div>

      {/* The 3 Golden Rules of Nigerian Fitness Nutrition */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black text-sm mb-4">
            01
          </div>
          <h3 className="text-base font-bold text-slate-900 mb-1.5">The "Fist-Sized" Swallow Rule</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            Keep your portion of Eba, Pounded Yam, or Amala no larger than your clenched fist. Then load the rest of your plate with vegetable-dense soup.
          </p>
        </div>

        <div className="p-6 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-800 flex items-center justify-center font-black text-sm mb-4">
            02
          </div>
          <h3 className="text-base font-bold text-slate-900 mb-1.5">Ditch the Free-Pour Oil</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            A single tablespoon of oil is 120 calories. Pouring freely can easily add 500+ hidden calories to a pot. Measure with a spoon, and let natural spices shine.
          </p>
        </div>

        <div className="p-6 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center font-black text-sm mb-4">
            03
          </div>
          <h3 className="text-base font-bold text-slate-900 mb-1.5">Drink Water, Not Liquid Sugar</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
            Commercial bottled soft drinks contain up to 10 cubes of sugar per bottle. Swap them for chilled water, coconut water, or unsweetened ginger zobo.
          </p>
        </div>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20'
                  : 'bg-white text-slate-700 hover:bg-emerald-50 border border-emerald-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative min-w-[260px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600/70" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search food or ingredient..."
            className="w-full pl-10 pr-3 py-2.5 rounded-2xl border border-emerald-100 bg-white text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 shadow-sm placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Food Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFoods.map((food) => {
          const style = ratingStyles[food.healthRating] || { badge: 'bg-slate-100 text-slate-800', text: 'text-slate-700' };
          return (
            <div
              key={food.id}
              className="p-6 rounded-[32px] bg-white border border-emerald-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    {food.category}
                  </span>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${style.badge}`}>
                    {food.healthRating}
                  </span>
                </div>

                <h3 className="text-lg font-black text-slate-900 leading-snug">
                  {food.name}
                </h3>
                {food.localName && (
                  <span className="text-xs font-semibold text-emerald-600 italic block mb-3">
                    {food.localName}
                  </span>
                )}

                <div className="inline-block px-3 py-1 rounded-xl bg-orange-50 border border-orange-200/70 text-xs font-black text-orange-800 mb-3">
                  🔥 {food.caloriesApprox}
                </div>

                <div className="text-xs text-slate-600 mb-4 leading-relaxed font-normal">
                  <strong className="text-slate-900 block mb-0.5 font-bold">Health Benefits:</strong>
                  {food.benefits}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-xs text-slate-900">
                <strong className="text-emerald-700 block mb-0.5 font-bold">Simeon's Pro Tip:</strong>
                {food.healthySwapOrTip}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
