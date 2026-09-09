import { useState } from 'react';
import { Calculator, Scale, Droplets, Info, Sparkles, CheckCircle2 } from 'lucide-react';

export function HealthCalculator() {
  // BMI state
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [weightKg, setWeightKg] = useState<number>(70);
  const [heightCm, setHeightCm] = useState<number>(172);
  const [weightLbs, setWeightLbs] = useState<number>(154);
  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(8);

  // Water calculator state
  const [activityLevel, setActivityLevel] = useState<'light' | 'moderate' | 'heavy'>('moderate');
  const [weatherCondition, setWeatherCondition] = useState<'mild' | 'hot' | 'harmattan'>('hot');

  // Compute BMI
  let weightInKg = weightKg;
  let heightInMeters = heightCm / 100;

  if (unit === 'imperial') {
    weightInKg = weightLbs * 0.453592;
    const totalInches = heightFt * 12 + heightIn;
    heightInMeters = totalInches * 0.0254;
  }

  const bmi = heightInMeters > 0 ? (weightInKg / (heightInMeters * heightInMeters)).toFixed(1) : '0';
  const bmiNum = parseFloat(bmi);

  let bmiCategory = {
    label: 'Normal Healthy Weight',
    color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    description: 'You are in the optimal body mass range. Focus on building functional strength and maintaining active daily habits.'
  };

  if (bmiNum < 18.5) {
    bmiCategory = {
      label: 'Underweight',
      color: 'text-sky-700 bg-sky-50 border-sky-200',
      description: 'Focus on nutrient-dense Nigerian meals like beans, moi-moi, eggs, avocado, and resistance workouts to build healthy muscle mass.'
    };
  } else if (bmiNum >= 25 && bmiNum < 29.9) {
    bmiCategory = {
      label: 'Overweight',
      color: 'text-amber-700 bg-amber-50 border-amber-200',
      description: 'Incorporate brisk daily walks (7,000+ steps), practice the half-plate vegetable swallow rule, and drink chilled water instead of sodas.'
    };
  } else if (bmiNum >= 30) {
    bmiCategory = {
      label: 'Obese',
      color: 'text-rose-700 bg-rose-50 border-rose-200',
      description: 'Prioritize gradual, sustainable habits. Cut out sugary drinks, walk 20-30 minutes every morning, and measure cooking oils carefully.'
    };
  }

  // Ideal weight range calculation (BMI 18.5 - 24.9)
  const minHealthyKg = (18.5 * heightInMeters * heightInMeters).toFixed(1);
  const maxHealthyKg = (24.9 * heightInMeters * heightInMeters).toFixed(1);

  // Compute Tropical Water Need
  // Base: 35ml per kg of body weight
  let waterMl = weightInKg * 35;
  if (activityLevel === 'moderate') waterMl += 500;
  if (activityLevel === 'heavy') waterMl += 900;
  if (weatherCondition === 'hot') waterMl += 500;
  if (weatherCondition === 'harmattan') waterMl += 400;

  const waterLiters = (waterMl / 1000).toFixed(1);
  const waterGlasses = Math.round(waterMl / 250);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      <div className="p-6 sm:p-7 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
        <div className="flex items-center space-x-2.5 mb-1">
          <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
          <h2 className="text-2xl font-black text-slate-900">
            Health & Climate Calculators
          </h2>
        </div>
        <p className="text-sm text-slate-500 font-normal">
          Check your Body Mass Index (BMI) and calculate your personalized daily hydration requirement for the Nigerian climate.
        </p>
      </div>

      {/* BMI Calculator Card */}
      <div className="p-6 sm:p-8 rounded-[32px] bg-white border border-emerald-100 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-900">BMI & Healthy Weight Calculator</h3>
              <span className="text-xs text-slate-500 font-normal">Assess your body composition baseline</span>
            </div>
          </div>

          {/* Unit Toggle */}
          <div className="flex items-center p-1 rounded-2xl bg-emerald-50 border border-emerald-100">
            <button
              onClick={() => setUnit('metric')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                unit === 'metric' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Metric (kg/cm)
            </button>
            <button
              onClick={() => setUnit('imperial')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                unit === 'imperial' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Imperial (lbs/ft)
            </button>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {unit === 'metric' ? (
            <>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wide">Weight (kg)</label>
                <input
                  type="number"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-2xl border border-emerald-100 font-black text-slate-900 focus:ring-2 focus:ring-emerald-500 bg-emerald-50/30"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wide">Height (cm)</label>
                <input
                  type="number"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-2xl border border-emerald-100 font-black text-slate-900 focus:ring-2 focus:ring-emerald-500 bg-emerald-50/30"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wide">Weight (lbs)</label>
                <input
                  type="number"
                  value={weightLbs}
                  onChange={(e) => setWeightLbs(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-2xl border border-emerald-100 font-black text-slate-900 focus:ring-2 focus:ring-emerald-500 bg-emerald-50/30"
                />
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wide">Feet</label>
                  <input
                    type="number"
                    value={heightFt}
                    onChange={(e) => setHeightFt(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-2xl border border-emerald-100 font-black text-slate-900 focus:ring-2 focus:ring-emerald-500 bg-emerald-50/30"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs font-bold text-slate-700 block mb-1.5 uppercase tracking-wide">Inches</label>
                  <input
                    type="number"
                    value={heightIn}
                    onChange={(e) => setHeightIn(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-2xl border border-emerald-100 font-black text-slate-900 focus:ring-2 focus:ring-emerald-500 bg-emerald-50/30"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Result Box */}
        <div className="p-6 rounded-[28px] bg-emerald-50/60 border border-emerald-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider block mb-0.5">Your Body Mass Index</span>
            <div className="flex items-baseline justify-center sm:justify-start gap-2.5">
              <span className="text-4xl font-black text-slate-900">{bmi}</span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${bmiCategory.color}`}>
                {bmiCategory.label}
              </span>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <span className="text-xs text-slate-500 block font-medium">Healthy Weight Target:</span>
            <span className="text-base font-black text-slate-900">
              {minHealthyKg} kg - {maxHealthyKg} kg
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed bg-white p-4 rounded-2xl border border-emerald-100 font-normal">
          <strong className="text-slate-900 font-bold">Recommendation: </strong>
          {bmiCategory.description}
        </p>
      </div>

      {/* Tropical Climate Water Requirement Calculator */}
      <div className="p-6 sm:p-8 rounded-[32px] bg-sky-50/80 border border-sky-200/80 shadow-sm">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 rounded-2xl bg-sky-500 text-white shadow-sm">
            <Droplets className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-black text-sky-950">Tropical Daily Hydration Calculator</h3>
            <span className="text-xs text-sky-800 font-medium">Customized for heat, humidity, and active sweat</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-xs font-bold text-sky-900 block mb-1.5 uppercase tracking-wide">Daily Movement Level</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'light', label: 'Desk / Light' },
                { id: 'moderate', label: 'Moderate' },
                { id: 'heavy', label: 'Heavy Workout' },
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => setActivityLevel(lvl.id as 'light' | 'moderate' | 'heavy')}
                  className={`py-2.5 px-1 text-xs font-bold rounded-2xl border transition-all text-center ${
                    activityLevel === lvl.id
                      ? 'bg-sky-500 text-white border-sky-500 shadow-xs scale-102'
                      : 'bg-white text-sky-900 border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-sky-900 block mb-1.5 uppercase tracking-wide">Weather / Environment</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'mild', label: 'Mild / AC' },
                { id: 'hot', label: 'Hot Sun' },
                { id: 'harmattan', label: 'Harmattan' },
              ].map((w) => (
                <button
                  key={w.id}
                  onClick={() => setWeatherCondition(w.id as 'mild' | 'hot' | 'harmattan')}
                  className={`py-2.5 px-1 text-xs font-bold rounded-2xl border transition-all text-center ${
                    weatherCondition === w.id
                      ? 'bg-sky-500 text-white border-sky-500 shadow-xs scale-102'
                      : 'bg-white text-sky-900 border-sky-200 hover:bg-sky-100'
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Hydration Result Card */}
        <div className="p-6 rounded-[28px] bg-white border border-sky-200 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <div>
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider block mb-0.5">
              Recommended Daily Fluid Intake
            </span>
            <span className="text-3xl sm:text-4xl font-black text-sky-950">
              {waterLiters} Liters
            </span>
          </div>

          <div className="text-center sm:text-right">
            <span className="text-xs text-sky-700 block font-bold uppercase tracking-wider">Standard Water Glasses (250ml):</span>
            <span className="text-2xl sm:text-3xl font-black text-sky-900">
              ~{waterGlasses} Glasses
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
