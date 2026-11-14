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
  Copy
} from 'lucide-react';
import { UNDER_ARMOUR_PRODUCTS } from '../data/underArmourData';
import { UnderArmourProduct, UnderArmourCategory, UnderArmourOrderItem } from '../types';

interface UnderArmourStoreViewProps {
  onToast: (msg: string) => void;
}

export function UnderArmourStoreView({ onToast }: UnderArmourStoreViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<UnderArmourCategory>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Active product modal
  const [modalProduct, setModalProduct] = useState<UnderArmourProduct | null>(null);
  const [modalSelectedSize, setModalSelectedSize] = useState<string>('');
  const [modalSelectedColor, setModalSelectedColor] = useState<string>('');

  // Cart / Order Bag State
  const [cart, setCart] = useState<UnderArmourOrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [checkoutStep, setCheckoutStep] = useState<'review' | 'payment_details' | 'success'>('review');

  const filteredProducts = UNDER_ARMOUR_PRODUCTS.filter(item => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesGender = selectedGender === 'all' || item.gender.toLowerCase().includes(selectedGender.toLowerCase());
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesGender && matchesSearch;
  });

  const openProductModal = (product: UnderArmourProduct) => {
    setModalProduct(product);
    setModalSelectedSize(product.sizes[0] || 'M');
    setModalSelectedColor(product.colorways[0]?.name || 'Standard');
  };

  const addToCart = (product: UnderArmourProduct, size: string, color: string) => {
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
    onToast(`Added ${product.name} (${size}, ${color}) to your Gear Bag!`);
  };

  const modalWhatsappUrl = (() => {
    if (!modalProduct) return 'https://wa.me/2349033333333';
    const text = `*SIMEON FITNESS PRO APPAREL ORDER*%0A%0A*Item:* ${modalProduct.name}%0A*Size:* ${modalSelectedSize}%0A*Color:* ${modalSelectedColor}%0A*Price:* ₦${modalProduct.priceNaira.toLocaleString()}%0A%0AHello Coach Simeon, I selected this from your Simeon Fitness collection. Please confirm stock and delivery to my address!`;
    return `https://wa.me/2349033333333?text=${text}`;
  })();

  const cartWhatsappUrl = (() => {
    if (cart.length === 0) return 'https://wa.me/2349033333333';
    const itemsList = cart.map(i => `• ${i.product.name} (Size: ${i.selectedSize}, Color: ${i.selectedColor}, Qty: ${i.quantity}) - ₦${(i.product.priceNaira * i.quantity).toLocaleString()}`).join('%0A');
    const total = cart.reduce((sum, i) => sum + (i.product.priceNaira * i.quantity), 0);
    const text = `*SIMEON FITNESS PRO GEAR BAG ORDER*%0A%0A*Items Selected:*%0A${itemsList}%0A%0A*Grand Total:* ₦${total.toLocaleString()}%0A%0AHello Coach Simeon, I have finalized my Simeon Fitness outfit & shoes order. Please guide me on OPay Direct Gateway checkout and courier delivery.`;
    return `https://wa.me/2349033333333?text=${text}`;
  })();

  const cartTotalNaira = cart.reduce((sum, item) => sum + (item.product.priceNaira * item.quantity), 0);

  return (
    <div className="space-y-6">
      
      {/* Fitness Model Brand Hero Banner (Orange Signature Theme) */}
      <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2 flex-wrap">
              <span className="text-[11px] font-black uppercase tracking-widest text-amber-200 bg-black/20 px-3 py-1 rounded-full border border-white/10 inline-flex items-center">
                <Flame className="w-3.5 h-3.5 mr-1.5 fill-amber-300" />
                Coach Simeon Fitness Model Showcase
              </span>
              <span className="text-[11px] font-bold text-orange-100 bg-orange-700/60 px-2.5 py-0.5 rounded-full">
                Authentic Under Armour Athletics
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              Under Armour Pro Outfits & Shoes
            </h2>
            <p className="text-orange-100 text-xs sm:text-sm leading-relaxed font-medium">
              Curated by Coach Simeon for high-performance Nigerian athletes. Browse stage-tested compression tops, squat-proof 2-in-1 shorts, and ground-locking Project Rock lifting shoes. Order directly with Coach Simeon on WhatsApp!
            </p>
          </div>

          {/* Model Stats / Quick Gear Bag Button */}
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0">
            <button
              onClick={() => setIsCartOpen(true)}
              className="px-6 py-3.5 rounded-2xl bg-black hover:bg-slate-900 text-white font-black text-xs uppercase tracking-wider shadow-xl shadow-black/20 flex items-center justify-center space-x-2 transition-all active:scale-95 cursor-pointer border border-white/15"
            >
              <ShoppingBag className="w-4 h-4 text-orange-400" />
              <span>View Gear Bag ({cart.reduce((s, i) => s + i.quantity, 0)})</span>
            </button>

            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-3 text-xs text-orange-100 border border-white/20">
              <span className="font-bold block text-white">Simeon Fitness Model Specs:</span>
              <span className="text-[11px] text-amber-200">Height: 6'1" (186cm) • Model Size: L Tops / L Bottoms / UK 9.5 Shoes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-3xl p-5 border border-orange-200/90 shadow-sm space-y-4">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Category Filter Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 text-xs">
            {[
              { id: 'all', label: 'All Gear' },
              { id: 'compression_tops', label: 'Tops & Compression' },
              { id: 'shorts_pants', label: 'Shorts & Bottoms' },
              { id: 'shoes_footwear', label: 'Shoes & Footwear' },
              { id: 'hoodies_outerwear', label: 'Hoodies & Sweats' },
              { id: 'gym_accessories', label: 'Caps & Accessories' }
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-3.5 py-2 rounded-2xl font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search gear or shoes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-hidden focus:border-orange-500 focus:bg-white"
            />
          </div>

        </div>

        {/* Gender / Silhouette Filter */}
        <div className="flex items-center space-x-2 text-xs pt-1 border-t border-slate-100">
          <span className="text-slate-500 font-bold uppercase text-[10px]">Filter Fit:</span>
          {['all', 'Men', 'Women', 'Unisex'].map(g => (
            <button
              key={g}
              onClick={() => setSelectedGender(g)}
              className={`px-2.5 py-1 rounded-xl font-semibold transition-colors cursor-pointer ${
                selectedGender === g 
                  ? 'bg-orange-100 text-orange-900 font-bold' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {g === 'all' ? 'All Athletes' : `${g}'s Fits`}
            </button>
          ))}
        </div>

      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => {
          return (
            <div
              key={product.id}
              className="bg-white rounded-3xl border border-orange-200/80 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
            >
              {/* Product Visual Container */}
              <div className="relative h-64 bg-slate-100 overflow-hidden">
                <img
                  src={product.featuredImage}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Badge Overlay */}
                {product.badge && (
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-orange-600 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                      {product.badge}
                    </span>
                  </div>
                )}

                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold">
                    {product.gender}
                  </span>
                </div>

                {/* Quick View Button */}
                <button
                  onClick={() => openProductModal(product)}
                  className="absolute bottom-3 right-3 p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-md transition-all active:scale-90 cursor-pointer"
                  title="View Specs & Fit Guide"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600 block">
                    {product.categoryLabel}
                  </span>

                  <h3 className="text-lg font-black text-slate-900 leading-snug mt-0.5">
                    {product.name}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-2 mt-1 font-normal">
                    {product.tagline}
                  </p>
                </div>

                {/* Coach Simeon Fit Review Box */}
                <div className="p-3 rounded-2xl bg-orange-50/70 border border-orange-200/80 text-[11px] text-slate-700 space-y-1">
                  <span className="font-extrabold text-orange-950 flex items-center">
                    <Award className="w-3 h-3 mr-1 text-orange-600" />
                    Model Review by Coach Simeon:
                  </span>
                  <p className="line-clamp-2 italic font-normal">
                    "{product.athleteReviewBySimeon}"
                  </p>
                </div>

                {/* Available Colorway Swatches */}
                <div className="flex items-center space-x-1.5 pt-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 mr-1">Colors:</span>
                  {product.colorways.map((cw, i) => (
                    <div
                      key={i}
                      className={`w-4 h-4 rounded-full border border-slate-300 ${cw.bgClass}`}
                      title={cw.name}
                    />
                  ))}
                </div>

                {/* Price & Actions */}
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
                    <span className="text-[10px] font-bold text-emerald-700">Verified Authentic UA</span>
                  </div>

                  <button
                    onClick={() => openProductModal(product)}
                    className="px-4 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-orange-500/25 active:scale-95 cursor-pointer flex items-center space-x-1.5"
                  >
                    <span>Choose & Order</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* DETAIL MODAL FOR ORDERING & SIZING */}
      {modalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-orange-200 shadow-2xl p-6 sm:p-8 space-y-6 relative">
            
            {/* Close Button */}
            <button
              onClick={() => setModalProduct(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Product Header */}
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="w-full sm:w-48 h-56 rounded-2xl bg-slate-100 overflow-hidden shrink-0">
                <img
                  src={modalProduct.featuredImage}
                  alt={modalProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2 flex-1">
                <span className="text-xs font-black uppercase text-orange-600 tracking-wider">
                  {modalProduct.categoryLabel} • {modalProduct.gender}
                </span>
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
              </div>
            </div>

            {/* Colorway Selection */}
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                1. Select Colorway: <strong className="text-orange-600">{modalSelectedColor}</strong>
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
                    <span className={`w-3 h-3 rounded-full ${cw.bgClass}`} />
                    <span>{cw.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                2. Select Size: <strong className="text-orange-600">{modalSelectedSize}</strong>
              </span>
              <div className="flex flex-wrap gap-2">
                {modalProduct.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setModalSelectedSize(sz)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      modalSelectedSize === sz
                        ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Coach Simeon Athlete Fit Notes */}
            <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200 space-y-1.5 text-xs">
              <span className="font-extrabold text-orange-950 flex items-center">
                <Flame className="w-4 h-4 mr-1 text-orange-600" />
                Coach Simeon Fitness Model Fit & Styling Advice:
              </span>
              <p className="text-slate-700 leading-relaxed font-normal">
                {modalProduct.athleteReviewBySimeon}
              </p>
            </div>

            {/* Key Specifications */}
            <div className="space-y-1.5 text-xs">
              <span className="font-bold text-slate-800">Performance Specs:</span>
              <ul className="list-disc list-inside space-y-1 text-slate-600">
                {modalProduct.keySpecs.map((spec, i) => (
                  <li key={i}>{spec}</li>
                ))}
              </ul>
            </div>

            {/* Order Action Buttons */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={() => {
                  addToCart(modalProduct, modalSelectedSize, modalSelectedColor);
                  setModalProduct(null);
                }}
                className="w-full sm:flex-1 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4 text-orange-600" />
                <span>Add to Gear Bag</span>
              </button>

              <a
                href={modalWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onToast('Opening WhatsApp with pre-filled order!')}
                className="w-full sm:flex-1 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-600/30 cursor-pointer flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Order on WhatsApp (Coach Simeon)</span>
              </a>
            </div>

          </div>
        </div>
      )}

      {/* GEAR BAG / CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl p-6 sm:p-8 space-y-6 overflow-y-auto">
            
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-orange-500" />
                  <h3 className="text-xl font-black text-slate-900">Your Pro Gear Bag</h3>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="divide-y divide-slate-100 mt-4">
                {cart.length === 0 ? (
                  <div className="py-16 text-center text-slate-500 space-y-2">
                    <Shirt className="w-10 h-10 mx-auto text-slate-300" />
                    <p className="text-xs font-bold">Your Gear Bag is currently empty.</p>
                    <p className="text-[11px]">Select your favorite Under Armour outfit or shoes to start.</p>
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

            {/* Cart Footer */}
            {cart.length > 0 && (
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-extrabold uppercase text-slate-500">Order Subtotal:</span>
                  <span className="text-2xl font-black text-slate-900 font-mono">
                    ₦{cartTotalNaira.toLocaleString()}
                  </span>
                </div>

                <div className="space-y-2">
                  <a
                    href={cartWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onToast('Opening WhatsApp order with Coach Simeon!')}
                    className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-emerald-600/30 cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-white" />
                    <span>Send Order via WhatsApp to Coach Simeon</span>
                  </a>

                  <div className="p-3.5 rounded-2xl bg-orange-50 border border-orange-200 text-slate-800 text-[11px] space-y-1.5">
                    <span className="font-extrabold text-orange-950 block flex items-center">
                      <ShieldCheck className="w-3.5 h-3.5 mr-1 text-orange-600" />
                      OPay Direct Payment Gateway Option:
                    </span>
                    <p className="text-slate-700 font-medium">
                      Complete payment securely via OPay App Direct Gateway or send transfer confirmation directly to Coach Simeon on WhatsApp.
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
