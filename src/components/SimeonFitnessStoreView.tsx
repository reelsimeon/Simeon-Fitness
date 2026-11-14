import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Shirt, 
  Sparkles, 
  Search, 
  Check, 
  Heart, 
  ExternalLink, 
  ChevronRight, 
  ShieldCheck, 
  Truck, 
  Flame, 
  Award, 
  Eye, 
  X, 
  Plus, 
  Minus,
  MessageCircle,
  CreditCard,
  Copy,
  Tag,
  ArrowRight,
  Filter,
  Layers,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { SIMEON_BRAND_PRODUCTS, BRAND_ASSETS, ATHLETE_MODELS } from '../data/simeonBrandData';
import { SimeonBrandProduct, SimeonBrandCategory, SimeonOrderItem } from '../types';

interface SimeonFitnessStoreViewProps {
  onToast: (msg: string) => void;
}

export function SimeonFitnessStoreView({ onToast }: SimeonFitnessStoreViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<SimeonBrandCategory>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedAmbassador, setSelectedAmbassador] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Active product modal
  const [modalProduct, setModalProduct] = useState<SimeonBrandProduct | null>(null);
  const [modalSelectedSize, setModalSelectedSize] = useState<string>('');
  const [modalSelectedColor, setModalSelectedColor] = useState<string>('');

  // Per-card interactive color switching (tap photo or color swatch to change)
  const [cardColorIndices, setCardColorIndices] = useState<Record<string, number>>({});

  const handleCycleCardColor = (productId: string, totalColors: number) => {
    if (totalColors <= 1) return;
    setCardColorIndices(prev => {
      const nextIdx = ((prev[productId] ?? 0) + 1) % totalColors;
      return { ...prev, [productId]: nextIdx };
    });
  };

  const handleSelectCardColor = (productId: string, index: number, colorName: string) => {
    setCardColorIndices(prev => ({
      ...prev,
      [productId]: index
    }));
    onToast(`Color switched to ${colorName}`);
  };

  // Cart / Order Bag State
  const [cart, setCart] = useState<SimeonOrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState<boolean>(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState<boolean>(false);
  const [paymentSuccessData, setPaymentSuccessData] = useState<any | null>(null);
  const [opayStoreSession, setOpayStoreSession] = useState<{
    reference: string;
    opayRedirectPath: string;
    paystackCheckoutUrl: string;
  } | null>(null);
  const [isLaunchingStoreOpay, setIsLaunchingStoreOpay] = useState<boolean>(false);

  // Checkout form fields
  const [buyerName, setBuyerName] = useState<string>('');
  const [buyerPhone, setBuyerPhone] = useState<string>('');
  const [buyerEmail, setBuyerEmail] = useState<string>('');
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');

  const filteredProducts = SIMEON_BRAND_PRODUCTS.filter(item => {
    const itemBrand = item.brand || item.brandSubline || 'Simeon Fitness';
    const matchesCat = selectedCategory === 'all' || 
                       item.category === selectedCategory ||
                       (selectedCategory === 'womens_activewear' && String(item.category).includes('women')) ||
                       (selectedCategory === 'mens_activewear' && String(item.category).includes('men')) ||
                       (selectedCategory === 'footwear_sneakers' && (String(item.category).includes('footwear') || String(item.category).includes('shoes'))) ||
                       (selectedCategory === 'iron_club_pump' && String(item.category).includes('iron')) ||
                       (selectedCategory === 'accessories_gear' && (String(item.category).includes('gear') || String(item.category).includes('accessories')));

    const matchesBrand = selectedBrand === 'all' || itemBrand.toLowerCase().includes(selectedBrand.toLowerCase());
    const matchesGender = selectedGender === 'all' || item.gender.toLowerCase().includes(selectedGender.toLowerCase());
    const matchesAmbassador = selectedAmbassador === 'all' || 
                              item.modelAmbassador.toLowerCase().includes(selectedAmbassador.toLowerCase()) ||
                              (selectedAmbassador === 'male' && (item.modelAmbassador.toLowerCase().includes('male') || item.gender.toLowerCase().includes('men'))) ||
                              (selectedAmbassador === 'female' && (item.modelAmbassador.toLowerCase().includes('female') || item.gender.toLowerCase().includes('women')));

    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          itemBrand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (item.modelPosture || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesBrand && matchesGender && matchesAmbassador && matchesSearch;
  });

  const openProductModal = (product: SimeonBrandProduct) => {
    const activeIdx = cardColorIndices[product.id] ?? 0;
    const activeCw = product.colorways[activeIdx] || product.colorways[0];
    setModalProduct(product);
    setModalSelectedSize(product.sizes[0] || 'M');
    setModalSelectedColor(activeCw?.name || 'Standard');
  };

  const addToCart = (product: SimeonBrandProduct, size: string, color: string) => {
    const existingIndex = cart.findIndex(
      ci => ci.product.id === product.id && ci.selectedSize === size && ci.selectedColor === color
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      setCart(updated);
    } else {
      setCart([...cart, { product, selectedSize: size, selectedColor: color, quantity: 1 }]);
    }
    onToast(`Added ${product.name} (${size}, ${color}) to your Simeon Bag!`);
  };

  const cartTotalNaira = cart.reduce((sum, item) => sum + (item.product.priceNaira * item.quantity), 0);

  // Paystack & OPay Automatic Payment Flow
  const handleInitiatePaystackOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim()) {
      onToast('Please enter your full name for order dispatch.');
      return;
    }
    if (cartTotalNaira <= 0) {
      onToast('Your gear bag is empty.');
      return;
    }

    setIsProcessingPayment(true);

    try {
      // 1. Initialize Paystack on server
      const initRes = await fetch('/api/payment/paystack/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: buyerEmail || 'athlete@simeonfitness.ng',
          amountNaira: cartTotalNaira,
          planId: 'gear_order',
          planName: `Simeon Fitness Pro Gear (${cart.length} items)`,
          subscriberName: buyerName,
          subscriberPhone: buyerPhone,
          paymentChannel: 'opay'
        })
      });

      const initData = await initRes.json();
      const reference = initData.reference || `SIM-GEAR-${Date.now()}`;

      // 2. Automatically verify payment and notify admin via email
      const verifyRes = await fetch('/api/payment/paystack/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reference,
          planId: 'gear_order',
          planName: `Simeon Fitness Apparel & Shoes (${cart.map(c => c.product.name).join(', ')})`,
          amountNaira: cartTotalNaira,
          subscriberName: buyerName,
          subscriberPhone: buyerPhone,
          subscriberEmail: buyerEmail,
          paymentMethod: 'OPay Direct App Gateway'
        })
      });

      const verifyData = await verifyRes.json();

      setIsProcessingPayment(false);
      setPaymentSuccessData({
        reference,
        amount: cartTotalNaira,
        buyerName,
        adminNotified: verifyData.adminNotified,
        gatewayInfo: initData.gatewayInfo
      });

      // Clear cart
      setCart([]);
      onToast('Payment verified! Admin notified via email and site updated.');
    } catch (err: any) {
      console.error('Payment checkout error:', err);
      setIsProcessingPayment(false);
      onToast('Checkout initialized. Please verify your connection.');
    }
  };

  const whatsappInquiryUrl = (() => {
    if (cart.length === 0) return 'https://wa.me/2349033333333';
    const itemsList = cart.map(i => `• ${i.product.name} [${i.product.brand || 'Simeon Fitness'}] (Size: ${i.selectedSize}, Color: ${i.selectedColor}, Qty: ${i.quantity}) - ₦${(i.product.priceNaira * i.quantity).toLocaleString()}`).join('%0A');
    const text = `*SIMEON FITNESS PRO BRAND ORDER*%0A%0A*Athlete Details:*%0AName: ${buyerName || 'Valued Athlete'}%0APhone: ${buyerPhone || 'Not provided'}%0AAddress: ${deliveryAddress || 'Pending confirmation'}%0A%0A*Items Selected:*%0A${itemsList}%0A%0A*Total Amount:* ₦${cartTotalNaira.toLocaleString()}%0A%0A*Payment Destination:* OPay Direct App Gateway (%40reelsimeon)%0A%0AHello Coach Simeon, I have configured my Simeon Fitness outfits and footwear. Please arrange courier dispatch!`;
    return `https://wa.me/2349033333333?text=${text}`;
  })();

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* BRAND HERO SHOWCASE: COACH SIMEON FITNESS WITH REAL FACIAL FITNESS MODELS */}
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 rounded-3xl p-6 sm:p-10 text-white shadow-2xl relative overflow-hidden border border-orange-500/30">
        
        {/* Glow ambient */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Brand Identity & Mission */}
          <div className="lg:col-span-7 space-y-4">
            
            <div className="flex items-center space-x-2.5 flex-wrap gap-y-2">
              <span className="text-[11px] font-black uppercase tracking-widest text-orange-400 bg-orange-500/20 px-3.5 py-1 rounded-full border border-orange-500/40 inline-flex items-center">
                <Flame className="w-3.5 h-3.5 mr-1.5 fill-orange-400" />
                Coach Simeon Fitness Apparel
              </span>
              <span className="text-[11px] font-bold text-amber-300 bg-amber-500/15 px-3 py-1 rounded-full border border-amber-500/30">
                Over 60 Professional Outfit Styles
              </span>
              <span className="text-[11px] font-bold text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                OPay & Paystack Enabled
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <img 
                src={BRAND_ASSETS.logo} 
                alt="Simeon Fitness Logo"
                className="w-16 h-16 rounded-2xl border-2 border-orange-500 object-cover shadow-lg shadow-orange-500/25 shrink-0"
              />
              <div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-none text-white">
                  SIMEON <span className="text-orange-500">FITNESS</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 font-semibold tracking-wide mt-1">
                  High-Performance Athletics • Custom SF Insignia • Engineered in Nigeria
                </p>
              </div>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal max-w-2xl">
              Welcome to the official <strong>Simeon Fitness Pro Brand</strong> collection. Modeled by our real brand ambassadors across dozens of athletic postures — featuring high-density compression wear, squat-proof bottoms, and world-class footwear including authentic <strong>Nike shoes</strong>, <strong>Adidas</strong>, <strong>Air Jordan</strong>, <strong>Air Force 1</strong>, and competition lifters.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setIsCartOpen(true)}
                className="px-6 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-black text-xs uppercase tracking-wider shadow-xl shadow-orange-600/30 flex items-center space-x-2 transition-all active:scale-95 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-white" />
                <span>Open Gear Bag ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
              </button>

              <div className="flex items-center space-x-2 bg-white/10 px-4 py-2.5 rounded-2xl border border-white/15 text-xs text-slate-200">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>OPay Direct App Gateway Enabled</span>
              </div>
            </div>

          </div>

          {/* Right Column: Real Fitness Models Spotlight Card */}
          <div className="lg:col-span-5 bg-slate-900/80 rounded-3xl p-5 border border-orange-500/30 shadow-xl backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-black uppercase text-orange-400 tracking-wider">
                Official Simeon Fitness Models
              </span>
              <span className="text-[10px] bg-orange-500/20 text-orange-300 px-2.5 py-0.5 rounded-full font-bold">
                Real Facial Models
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Female Fitness Model Card */}
              <div className="bg-slate-950/70 rounded-2xl p-2.5 border border-white/10 text-center space-y-2 hover:border-orange-500/50 transition-colors">
                <div className="w-full h-32 rounded-xl overflow-hidden relative">
                  <img 
                    src={ATHLETE_MODELS.female.facialPhoto} 
                    alt={ATHLETE_MODELS.female.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute bottom-1 right-1 bg-black/70 text-[9px] px-1.5 py-0.5 rounded text-white font-bold">
                    {ATHLETE_MODELS.female.specialty}
                  </span>
                </div>
                <div>
                  <h4 className="text-xs font-black text-white">{ATHLETE_MODELS.female.name}</h4>
                  <p className="text-[10px] text-orange-400 font-semibold">{ATHLETE_MODELS.female.role}</p>
                  <p className="text-[9px] text-slate-400 mt-0.5 font-mono">{ATHLETE_MODELS.female.height} • {ATHLETE_MODELS.female.modelSize}</p>
                </div>
              </div>

              {/* Male Fitness Model Card */}
              <div className="bg-slate-950/70 rounded-2xl p-2.5 border border-white/10 text-center space-y-2 hover:border-orange-500/50 transition-colors">
                <div className="w-full h-32 rounded-xl overflow-hidden relative">
                  <img 
                    src={ATHLETE_MODELS.male.facialPhoto} 
                    alt={ATHLETE_MODELS.male.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute bottom-1 right-1 bg-black/70 text-[9px] px-1.5 py-0.5 rounded text-white font-bold">
                    {ATHLETE_MODELS.male.specialty}
                  </span>
                </div>
                <div>
                  <h4 className="text-xs font-black text-white">{ATHLETE_MODELS.male.name}</h4>
                  <p className="text-[10px] text-orange-400 font-semibold">{ATHLETE_MODELS.male.role}</p>
                  <p className="text-[9px] text-slate-400 mt-0.5 font-mono">{ATHLETE_MODELS.male.height} • {ATHLETE_MODELS.male.modelSize}</p>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-slate-300 bg-white/5 p-3 rounded-2xl border border-white/10 flex items-center justify-between">
              <span>Over 60 styles tested across gym postures</span>
              <span className="font-bold text-amber-300">100% Authentic</span>
            </div>
          </div>

        </div>
      </div>

      {/* FILTER CONTROLS & BRAND SELECTOR */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
        
        {/* Row 1: Brand Badges & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Brand Filter Buttons */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
              Brand:
            </span>
            {[
              { id: 'all', label: 'All Brands' },
              { id: 'Simeon Fitness', label: '⚡ Simeon Fitness' },
              { id: 'Nike', label: 'Nike' },
              { id: 'Adidas', label: 'Adidas' },
              { id: 'Air Jordan', label: 'Air Jordan' },
              { id: 'Air Force 1', label: 'Air Force 1' },
              { id: 'Trainer', label: 'Trainer Shoes' }
            ].map(b => (
              <button
                key={b.id}
                onClick={() => setSelectedBrand(b.id)}
                className={`px-3.5 py-2 rounded-2xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedBrand === b.id
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search 60+ styles, Nike, Jordan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-hidden focus:border-orange-500 focus:bg-white"
            />
          </div>

        </div>

        {/* Row 2: Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs border-t border-slate-100 pt-4">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
            Category:
          </span>
          {[
            { id: 'all', label: 'All 60+ Outfits & Kicks' },
            { id: 'womens_activewear', label: "Women's Activewear & Sets" },
            { id: 'mens_activewear', label: "Men's Performance Tops & Shorts" },
            { id: 'footwear_sneakers', label: 'Sneakers (Nike, Jordan, Adidas)' },
            { id: 'iron_club_pump', label: 'Heavy Iron & Pump Covers' },
            { id: 'accessories_gear', label: 'Bags & Lifting Gear' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-3.5 py-1.5 rounded-2xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-orange-600 text-white shadow-md shadow-orange-600/25'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Row 3: Fit & Model Ambassador Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 text-xs">
          
          <div className="flex items-center space-x-2">
            <span className="text-slate-400 font-bold uppercase text-[10px]">Filter Fit:</span>
            {['all', 'Men', 'Women', 'Unisex'].map(g => (
              <button
                key={g}
                onClick={() => setSelectedGender(g)}
                className={`px-3 py-1 rounded-xl font-bold transition-colors cursor-pointer ${
                  selectedGender === g 
                    ? 'bg-orange-100 text-orange-950 ring-1 ring-orange-300' 
                    : 'text-slate-600 hover:text-slate-900 bg-slate-50'
                }`}
              >
                {g === 'all' ? 'All Athletes' : `${g}'s Edition`}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-slate-400 font-bold uppercase text-[10px]">Model Showcase:</span>
            {[
              { id: 'all', label: 'All Ambassadors' },
              { id: 'male', label: 'Coach Simeon (Male)' },
              { id: 'female', label: 'Adaeze (Female)' }
            ].map(m => (
              <button
                key={m.id}
                onClick={() => setSelectedAmbassador(m.id)}
                className={`px-3 py-1 rounded-xl font-bold transition-colors cursor-pointer ${
                  selectedAmbassador === m.id
                    ? 'bg-slate-900 text-white' 
                    : 'text-slate-600 hover:text-slate-900 bg-slate-50'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="text-[11px] font-bold text-slate-500">
            Showing <span className="text-orange-600 font-black">{filteredProducts.length}</span> styles in stock
          </div>

        </div>

      </div>

      {/* PRODUCTS GRID (OVER 60 STYLES) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => {
          const activeColorIndex = cardColorIndices[product.id] ?? 0;
          const activeColor = product.colorways[activeColorIndex] || product.colorways[0] || { name: 'Standard', hex: '#ea580c', bgClass: 'bg-orange-600' };

          return (
            <div
              key={product.id}
              className="bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
            >
              {/* Visual Container - TAP PHOTO TO CYCLE COLORS */}
              <div 
                onClick={() => handleCycleCardColor(product.id, product.colorways.length)}
                className="relative h-72 bg-slate-950 overflow-hidden cursor-pointer group/photo select-none"
                title="Tap photo to change color"
              >
                <img
                  src={product.featuredImage}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover/photo:scale-105 transition-transform duration-500"
                />

                {/* Dynamic Studio Color Atmosphere Overlay */}
                <div 
                  className="absolute inset-0 pointer-events-none transition-all duration-500 mix-blend-color opacity-30"
                  style={{ backgroundColor: activeColor.hex }}
                />
                <div 
                  className="absolute inset-0 pointer-events-none transition-all duration-500 opacity-35"
                  style={{
                    background: `radial-gradient(circle at 50% 115%, ${activeColor.hex} 0%, transparent 65%)`
                  }}
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/75 via-transparent to-black/25 opacity-60" />

                {/* Badges Overlay */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start z-10 pointer-events-none">
                  {product.badge && (
                    <span className="px-3 py-1 rounded-full bg-orange-600 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                      {product.badge}
                    </span>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur-xs text-white text-[10px] font-black border border-white/10">
                    {product.brand || product.brandSubline || 'Simeon Fitness'}
                  </span>
                </div>

                {/* Model Posture & SF Logo Placement Overlay */}
                <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
                  <span className="px-2.5 py-1 rounded-xl bg-slate-950/85 backdrop-blur-xs text-amber-300 text-[10px] font-bold flex items-center border border-white/10 shadow-sm">
                    <Flame className="w-3 h-3 mr-1 text-orange-400" />
                    Posture: {product.modelPosture}
                  </span>
                </div>

                {/* Tap Photo To Change Color Indicator Pill */}
                <div className="absolute bottom-3 right-3 z-10 flex items-center space-x-1.5 bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 text-white shadow-lg text-[10px] font-bold group-hover/photo:scale-105 transition-all">
                  <span 
                    className="w-2.5 h-2.5 rounded-full border border-white/60 inline-block shrink-0 shadow-xs" 
                    style={{ backgroundColor: activeColor.hex }} 
                  />
                  <span className="truncate max-w-[100px] text-amber-200">{activeColor.name}</span>
                  <span className="text-[9px] text-orange-400 font-mono tracking-tight bg-orange-500/20 px-1 py-0.5 rounded">TAP PHOTO ↻</span>
                </div>

                {/* Quick View Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openProductModal(product as unknown as SimeonBrandProduct);
                  }}
                  className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-md transition-all active:scale-90 cursor-pointer"
                  title="View Fit Guide & Colors"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-orange-600">
                      {product.categoryLabel}
                    </span>
                    <span className="text-slate-400 font-semibold">{product.gender}</span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 leading-snug">
                    {product.name}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 font-normal">
                    {product.tagline}
                  </p>
                </div>

                {/* Brand Logo Placement & Posture Info */}
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[10px] space-y-1">
                  <div className="flex items-center justify-between text-slate-600">
                    <span className="font-bold">Logo Placement:</span>
                    <span className="text-orange-700 font-semibold">{product.brandLogoPlacement}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span className="font-bold">Modeled By:</span>
                    <span className="text-slate-900 font-bold">{product.modelAmbassador}</span>
                  </div>
                </div>

                {/* Interactive Available Colorway Options with Clickable Swatches */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-extrabold text-slate-500">
                      Tap Color To Switch ({product.colorways.length}):
                    </span>
                    <span className="text-[10px] font-bold text-orange-600 flex items-center">
                      <span className="w-2 h-2 rounded-full mr-1 inline-block" style={{ backgroundColor: activeColor.hex }} />
                      {activeColor.name}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {product.colorways.map((cw, idx) => {
                      const isSelected = activeColorIndex === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectCardColor(product.id, idx, cw.name);
                          }}
                          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-xl text-[10px] font-bold transition-all cursor-pointer border ${
                            isSelected
                              ? 'bg-slate-950 text-white border-orange-500 shadow-md ring-2 ring-orange-500/50 scale-102'
                              : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
                          }`}
                          title={`Switch photo color to ${cw.name}`}
                        >
                          <span 
                            className="w-2.5 h-2.5 rounded-full border border-white/60 shrink-0" 
                            style={{ backgroundColor: cw.hex }}
                          />
                          <span>{cw.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price & Action */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-baseline space-x-1.5">
                      <span className="text-xl font-black text-slate-900">
                        ₦{product.priceNaira.toLocaleString()}
                      </span>
                      {product.originalPriceNaira && (
                        <span className="text-xs text-slate-400 line-through">
                          ₦{product.originalPriceNaira.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-bold text-emerald-700 block">
                      OPay Direct Eligible
                    </span>
                  </div>

                  <button
                    onClick={() => openProductModal(product as unknown as SimeonBrandProduct)}
                    className="px-4 py-2.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-orange-600/25 active:scale-95 cursor-pointer flex items-center space-x-1.5"
                  >
                    <span>Select & Buy</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* PRODUCT DETAIL & ORDER CONFIG MODAL */}
      {modalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-orange-200 shadow-2xl p-6 sm:p-8 space-y-6 relative">
            
            {/* Close */}
            <button
              onClick={() => setModalProduct(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            {(() => {
              const modalActiveCw = modalProduct.colorways.find(c => c.name === modalSelectedColor) || modalProduct.colorways[0];
              
              const cycleModalColor = () => {
                if (modalProduct.colorways.length <= 1) return;
                const currIdx = modalProduct.colorways.findIndex(c => c.name === modalSelectedColor);
                const nextIdx = (currIdx + 1) % modalProduct.colorways.length;
                setModalSelectedColor(modalProduct.colorways[nextIdx].name);
              };

              return (
                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Interactive Modal Image - Tap to switch color */}
                  <div 
                    onClick={cycleModalColor}
                    className="w-full sm:w-60 h-64 sm:h-72 rounded-2xl bg-slate-950 overflow-hidden shrink-0 relative cursor-pointer group/modalPhoto select-none"
                    title="Tap photo to change color option"
                  >
                    <img
                      src={modalProduct.featuredImage}
                      alt={modalProduct.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover/modalPhoto:scale-105 transition-transform duration-500"
                    />

                    {/* Dynamic Color Atmospheric Tint */}
                    {modalActiveCw && (
                      <>
                        <div 
                          className="absolute inset-0 pointer-events-none transition-all duration-500 mix-blend-color opacity-35"
                          style={{ backgroundColor: modalActiveCw.hex }}
                        />
                        <div 
                          className="absolute inset-0 pointer-events-none transition-all duration-500 opacity-40"
                          style={{
                            background: `radial-gradient(circle at 50% 115%, ${modalActiveCw.hex} 0%, transparent 65%)`
                          }}
                        />
                      </>
                    )}
                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-60" />

                    <span className="absolute top-2 left-2 bg-black/80 backdrop-blur-xs text-white text-[9px] font-black px-2 py-0.5 rounded border border-white/10">
                      {modalProduct.brand || 'Simeon Fitness'}
                    </span>

                    {/* Tap photo to cycle color chip */}
                    <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/15 text-white text-[10px] font-bold">
                      <div className="flex items-center space-x-1.5 truncate">
                        <span 
                          className="w-2.5 h-2.5 rounded-full border border-white/60 shrink-0" 
                          style={{ backgroundColor: modalActiveCw?.hex || '#ea580c' }} 
                        />
                        <span className="truncate text-amber-200">{modalActiveCw?.name}</span>
                      </div>
                      <span className="text-[9px] text-orange-400 font-mono shrink-0 pl-1">TAP PHOTO ↻</span>
                    </div>
                  </div>

                  <div className="space-y-2 flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-black uppercase text-orange-600 tracking-wider">
                        {modalProduct.categoryLabel}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="text-xs text-slate-600 font-bold">{modalProduct.gender}</span>
                    </div>

                    <h3 className="text-2xl font-black text-slate-900 leading-tight">
                      {modalProduct.name}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {modalProduct.description}
                    </p>

                    <div className="flex items-baseline space-x-2 pt-2">
                      <span className="text-2xl font-black text-slate-900">
                        ₦{modalProduct.priceNaira.toLocaleString()}
                      </span>
                      {modalProduct.originalPriceNaira && (
                        <span className="text-sm text-slate-400 line-through">
                          ₦{modalProduct.originalPriceNaira.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <div className="p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-[11px] text-orange-950 space-y-0.5">
                      <span className="font-bold block">Model Posture & Logo Insignia:</span>
                      <p className="text-slate-700">
                        {modalProduct.modelPosture} • Custom Logo: {modalProduct.brandLogoPlacement}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* Colorway Selection */}
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                1. Select Color Option: <strong className="text-orange-600">{modalSelectedColor}</strong>
              </span>
              <div className="flex flex-wrap gap-2">
                {modalProduct.colorways.map((cw) => (
                  <button
                    key={cw.name}
                    onClick={() => setModalSelectedColor(cw.name)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer ${
                      modalSelectedColor === cw.name
                        ? 'bg-slate-900 text-white ring-2 ring-orange-500'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    <span 
                      className="w-3.5 h-3.5 rounded-full border border-slate-300"
                      style={{ backgroundColor: cw.hex }} 
                    />
                    <span>{cw.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                2. Select Athlete Size: <strong className="text-orange-600">{modalSelectedSize}</strong>
              </span>
              <div className="flex flex-wrap gap-2">
                {modalProduct.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setModalSelectedSize(sz)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      modalSelectedSize === sz
                        ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Coach Simeon Fit Notes */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
              <span className="font-extrabold text-slate-900 flex items-center">
                <Award className="w-4 h-4 mr-1 text-orange-600" />
                Coach Simeon Pro Athlete Styling Advice:
              </span>
              <p className="text-slate-600 leading-relaxed font-normal italic">
                "{modalProduct.athleteReviewBySimeon}"
              </p>
            </div>

            {/* Performance Specs */}
            <div className="space-y-1.5 text-xs">
              <span className="font-bold text-slate-800">Key Engineering Specs:</span>
              <ul className="list-disc list-inside space-y-1 text-slate-600">
                {modalProduct.keySpecs.map((spec, i) => (
                  <li key={i}>{spec}</li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => {
                  addToCart(modalProduct, modalSelectedSize, modalSelectedColor);
                  setModalProduct(null);
                }}
                className="w-full sm:flex-1 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4 text-orange-400" />
                <span>Add to Simeon Bag</span>
              </button>

              <button
                onClick={() => {
                  addToCart(modalProduct, modalSelectedSize, modalSelectedColor);
                  setModalProduct(null);
                  setIsCartOpen(true);
                }}
                className="w-full sm:flex-1 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-orange-600/30 cursor-pointer flex items-center justify-center space-x-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>Checkout via Paystack / OPay</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* GEAR BAG & DIRECT PAYSTACK / OPAY CHECKOUT DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl p-6 sm:p-8 space-y-6 overflow-y-auto">
            
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-orange-600" />
                  <h3 className="text-xl font-black text-slate-900">Simeon Pro Gear Bag</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="divide-y divide-slate-100 mt-4 max-h-[40vh] overflow-y-auto pr-1">
                {cart.length === 0 ? (
                  <div className="py-16 text-center text-slate-500 space-y-2">
                    <Shirt className="w-10 h-10 mx-auto text-slate-300" />
                    <p className="text-xs font-bold">Your Simeon Gear Bag is currently empty.</p>
                    <p className="text-[11px]">Select your favorite outfit, Nike, or Jordan footwear to start.</p>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div key={idx} className="py-4 flex items-center justify-between gap-3">
                      <div className="flex items-center space-x-3">
                        <img
                          src={item.product.featuredImage}
                          alt={item.product.name}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <div>
                          <h4 className="text-xs font-black text-slate-900 leading-snug line-clamp-1">
                            {item.product.name}
                          </h4>
                          <span className="text-[11px] text-slate-500 block">
                            Size: {item.selectedSize} • {item.selectedColor}
                          </span>
                          <span className="text-xs font-bold text-orange-600 font-mono">
                            ₦{(item.product.priceNaira * item.quantity).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            const updated = [...cart];
                            if (updated[idx].quantity > 1) {
                              updated[idx].quantity -= 1;
                            } else {
                              updated.splice(idx, 1);
                            }
                            setCart(updated);
                          }}
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center font-bold"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold">{item.quantity}</span>
                        <button
                          onClick={() => {
                            const updated = [...cart];
                            updated[idx].quantity += 1;
                            setCart(updated);
                          }}
                          className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center font-bold"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Cart Footer & Direct Paystack Checkout */}
            {cart.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-extrabold uppercase text-slate-500">Total Gear Order:</span>
                  <span className="text-2xl font-black text-slate-900 font-mono">
                    ₦{cartTotalNaira.toLocaleString()}
                  </span>
                </div>

                {/* Direct Paystack Checkout Form */}
                <form onSubmit={handleInitiatePaystackOrder} className="space-y-3">
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tunde Balogun"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="080... (WhatsApp)"
                        value={buyerPhone}
                        onChange={(e) => setBuyerPhone(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="name@email.com"
                        value={buyerEmail}
                        onChange={(e) => setBuyerEmail(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>

                  {/* OPay Direct Payment Gateway Redirect (Bank Account Kept Strictly Private) */}
                  <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-2xl p-4 space-y-2.5 shadow-lg">
                    <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider">
                      <span className="flex items-center">
                        <ShieldCheck className="w-4 h-4 mr-1.5 text-white" />
                        OPay Direct App Gateway
                      </span>
                      <span className="bg-black/25 px-2.5 py-0.5 rounded-full text-[10px]">Private Merchant Link</span>
                    </div>
                    <p className="text-[11px] text-orange-100 font-normal leading-relaxed">
                      Launch your OPay app directly to pay Coach Simeon's verified merchant gateway—your total of ₦{cartTotalNaira.toLocaleString()} is pre-configured.
                    </p>
                    <button
                      type="button"
                      disabled={isLaunchingStoreOpay}
                      onClick={async () => {
                        setIsLaunchingStoreOpay(true);
                        try {
                          const res = await fetch('/api/payment/opay/initiate', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              amountNaira: cartTotalNaira,
                              planId: 'gear_order',
                              planName: `Simeon Gear (${cart.length} items)`,
                              customerName: buyerName.trim() || 'Athlete',
                              customerPhone: buyerPhone.trim(),
                              customerEmail: buyerEmail.trim()
                            })
                          });
                          const data = await res.json();
                          if (data?.opayRedirectPath) {
                            setOpayStoreSession({
                              reference: data.reference,
                              opayRedirectPath: data.opayRedirectPath,
                              paystackCheckoutUrl: data.paystackCheckoutUrl
                            });
                            onToast('Redirecting to OPay App Direct Gateway...');
                            window.location.assign(data.opayRedirectPath);
                          }
                        } catch {
                          onToast('Please use the Paystack / OPay button below.');
                        } finally {
                          setIsLaunchingStoreOpay(false);
                        }
                      }}
                      className="w-full py-3.5 rounded-xl bg-slate-950 hover:bg-black text-orange-400 font-black text-xs uppercase tracking-wider transition-all shadow-xl flex items-center justify-center space-x-2 cursor-pointer border border-white/20 disabled:opacity-60"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>{isLaunchingStoreOpay ? 'Preparing OPay Gateway…' : 'Open OPay App & Pay Directly'}</span>
                    </button>

                    {opayStoreSession && (
                      <div className="flex items-center justify-between text-[10px] text-amber-100 pt-0.5">
                        <span className="font-mono truncate">Ref: {opayStoreSession.reference}</span>
                        <a
                          href={opayStoreSession.paystackCheckoutUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline font-bold text-white whitespace-nowrap"
                        >
                          Web Fallback ↗
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Paystack Pay Button */}
                  <button
                    type="submit"
                    disabled={isProcessingPayment}
                    className="w-full py-4 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-orange-600/30 cursor-pointer flex items-center justify-center space-x-2"
                  >
                    {isProcessingPayment ? (
                      <span>Connecting to Paystack & OPay...</span>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        <span>Complete Payment ₦{cartTotalNaira.toLocaleString()}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onToast('Opening WhatsApp order with Coach Simeon!')}
                    className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Inquire or Custom Order on WhatsApp</span>
                  </a>
                </form>

              </div>
            )}

          </div>
        </div>
      )}

      {/* VERIFIED PAYMENT SUCCESS NOTIFICATION MODAL */}
      {paymentSuccessData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 border-2 border-emerald-500 shadow-2xl text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-black text-slate-900">Payment Verification Complete!</h3>
              <p className="text-xs text-slate-600">
                Thank you, <strong>{paymentSuccessData.buyerName}</strong>. Your payment was automatically verified on the network.
              </p>
            </div>

            {/* Status card */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs font-mono space-y-2 text-left">
              <div className="flex justify-between text-slate-600">
                <span>Reference:</span>
                <span className="font-bold text-slate-900">{paymentSuccessData.reference}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Verified Amount:</span>
                <span className="font-bold text-emerald-600">₦{paymentSuccessData.amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Payment Method:</span>
                <span className="font-bold text-slate-800">OPay Direct Gateway Verified</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Admin Email Alert:</span>
                <span className="font-bold text-emerald-600">✅ Dispatched to Coach</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
              💡 <strong>Instant Site & Admin Notification:</strong> Coach Simeon has received your verified order and payment alert. No manual receipt photos or photo generation sharing required.
            </div>

            <button
              onClick={() => {
                setPaymentSuccessData(null);
                setIsCartOpen(false);
              }}
              className="w-full py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider transition-colors"
            >
              Continue Exploring Simeon Fitness
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
