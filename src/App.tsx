/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Menu, X, ChevronRight, Lightbulb, Search, Instagram, Facebook, ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS, Product } from './constants';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Decorative' | 'Technical'>('All');
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="min-h-screen selection:bg-gold selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Menu 
            className="w-6 h-6 cursor-pointer lg:hidden" 
            onClick={() => setIsMenuOpen(true)}
          />
          <span className="text-2xl font-serif tracking-widest uppercase gold-gradient font-semibold">ILUMIO</span>
        </div>

        <div className="hidden lg:flex gap-12 text-xs uppercase tracking-[0.2em] font-medium">
          <button onClick={() => setActiveCategory('All')} className={`hover:text-gold transition-colors ${activeCategory === 'All' ? 'text-gold' : ''}`}>Collections</button>
          <button onClick={() => setActiveCategory('Decorative')} className={`hover:text-gold transition-colors ${activeCategory === 'Decorative' ? 'text-gold' : ''}`}>Décoratif</button>
          <button onClick={() => setActiveCategory('Technical')} className={`hover:text-gold transition-colors ${activeCategory === 'Technical' ? 'text-gold' : ''}`}>Technique</button>
          <a href="#" className="hover:text-gold transition-colors">Sur Mesure</a>
        </div>

        <div className="flex items-center gap-6">
          <Search className="w-5 h-5 cursor-pointer hover:text-gold transition-colors" />
          <div className="relative cursor-pointer" onClick={() => setIsCartOpen(true)}>
            <ShoppingBag className="w-5 h-5 hover:text-gold transition-colors" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cart.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="fixed inset-0 z-[60] bg-black p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-16">
                <span className="text-2xl font-serif tracking-widest uppercase gold-gradient">ILUMIO</span>
                <X className="w-8 h-8 cursor-pointer" onClick={() => setIsMenuOpen(false)} />
              </div>
              <div className="flex flex-col gap-8 text-3xl font-serif italic">
                <button onClick={() => { setActiveCategory('All'); setIsMenuOpen(false); }} className="text-left hover:translate-x-4 transition-transform">Collections</button>
                <button onClick={() => { setActiveCategory('Decorative'); setIsMenuOpen(false); }} className="text-left hover:translate-x-4 transition-transform">Éclairage Décoratif</button>
                <button onClick={() => { setActiveCategory('Technical'); setIsMenuOpen(false); }} className="text-left hover:translate-x-4 transition-transform">Éclairage Technique</button>
                <button className="text-left hover:translate-x-4 transition-transform">Projets</button>
              </div>
            </div>
            <div className="flex gap-6">
              <Instagram className="w-6 h-6 opacity-50" />
              <Facebook className="w-6 h-6 opacity-50" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-40 scale-105"
            alt="Hero Lighting"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="text-xs uppercase tracking-[0.5em] mb-6 block text-gold/80 font-semibold">L'Art de la Lumière</span>
            <h1 className="text-6xl md:text-8xl font-serif italic mb-8 leading-tight">
              Sublimez votre <br />
              <span className="gold-gradient">Espace</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Découvrez notre collection exclusive de luminaires d'exception, alliant design intemporel et technologies d'éclairage de pointe.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-4 bg-gold text-black uppercase text-xs font-bold tracking-widest hover:bg-white transition-all duration-500 rounded-full flex items-center gap-3"
              >
                Explorer la Collection <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-10 py-4 border border-white/20 uppercase text-xs font-bold tracking-widest hover:bg-white/5 transition-all duration-500 rounded-full">
                Catalogue Technique
              </button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-white"></div>
        </motion.div>
      </header>

      {/* Product Section */}
      <main id="products" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-4xl font-serif mb-4 italic">Nos Collections</h2>
            <div className="h-[1px] w-24 bg-gold mb-6"></div>
            <p className="text-white/50 max-w-md">
              Une sélection rigoureuse de pièces iconiques et de solutions techniques pour architectes et particuliers.
            </p>
          </div>
          <div className="flex gap-4 text-[10px] uppercase tracking-widest">
            {['All', 'Decorative', 'Technical'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as any)}
                className={`px-6 py-2 rounded-full border transition-all ${
                  activeCategory === cat 
                    ? 'bg-white text-black border-white' 
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                {cat === 'All' ? 'Tout' : cat === 'Decorative' ? 'Décoratif' : 'Technique'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-white/5 rounded-2xl">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                    className="absolute bottom-6 right-6 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 hover:bg-gold"
                  >
                    <ShoppingBag className="w-5 h-5" />
                  </button>
                  <div className="absolute top-6 left-6">
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-md text-[10px] uppercase tracking-widest rounded-full border border-white/10">
                      {product.category}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-serif mb-2 group-hover:text-gold transition-colors">{product.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-white/40 text-sm font-light">{product.price.toLocaleString()} €</span>
                  <span className="text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                    Détails <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl bg-[#0F0F0F] rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 border border-white/10"
            >
              <div className="h-[400px] lg:h-full relative">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-6 left-6 w-10 h-10 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 hover:bg-white hover:text-black transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-12 flex flex-col justify-between">
                <div>
                  <span className="text-gold text-xs uppercase tracking-widest mb-4 block">{selectedProduct.category}</span>
                  <h2 className="text-4xl font-serif mb-6 italic">{selectedProduct.name}</h2>
                  <p className="text-white/60 mb-8 leading-relaxed font-light">
                    {selectedProduct.description}
                  </p>
                  <div className="space-y-4 mb-12">
                    <h4 className="text-[10px] uppercase tracking-widest text-white/30">Spécifications</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {selectedProduct.specs?.map((spec, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-white/80">
                          <div className="w-1 h-1 bg-gold rounded-full"></div>
                          {spec}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-8 border-t border-white/5">
                  <span className="text-3xl font-serif">{selectedProduct.price.toLocaleString()} €</span>
                  <button 
                    onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}
                    className="px-8 py-4 bg-white text-black uppercase text-xs font-bold tracking-widest hover:bg-gold transition-colors rounded-full"
                  >
                    Ajouter au Panier
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-[110]">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#0A0A0A] border-l border-white/10 p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-2xl font-serif italic">Votre Panier</h2>
                <X className="w-6 h-6 cursor-pointer opacity-50 hover:opacity-100" onClick={() => setIsCartOpen(false)} />
              </div>

              <div className="flex-1 overflow-y-auto space-y-8 pr-2">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center opacity-30 gap-4">
                    <ShoppingBag className="w-12 h-12" />
                    <p className="uppercase text-[10px] tracking-widest">Le panier est vide</p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.product.id} className="flex gap-6 group">
                      <div className="w-24 h-24 bg-white/5 rounded-xl overflow-hidden shrink-0">
                        <img src={item.product.image} className="w-full h-full object-cover" alt={item.product.name} />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <h4 className="font-serif text-lg mb-1">{item.product.name}</h4>
                          <p className="text-xs text-white/40 uppercase tracking-widest">{item.product.category}</p>
                        </div>
                        <div className="flex justify-between items-end">
                          <span className="text-sm text-white/60">Qté: {item.quantity}</span>
                          <div className="flex items-center gap-4">
                            <span className="text-sm">{(item.product.price * item.quantity).toLocaleString()} €</span>
                            <button onClick={() => removeFromCart(item.product.id)} className="text-white/20 hover:text-red-500 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="pt-8 border-t border-white/10 mt-8">
                  <div className="flex justify-between items-center mb-8">
                    <span className="uppercase text-[10px] tracking-[0.3em] opacity-50 font-semibold">Total</span>
                    <span className="text-3xl font-serif italic">{cartTotal.toLocaleString()} €</span>
                  </div>
                  <button className="w-full py-5 bg-gold text-black uppercase text-xs font-bold tracking-widest hover:bg-white transition-colors rounded-full">
                    Procéder au Paiement
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-white/5 py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="lg:col-span-2">
            <span className="text-3xl font-serif tracking-widest uppercase gold-gradient font-bold mb-8 block">ILUMIO</span>
            <p className="text-white/40 max-w-md leading-relaxed mb-8">
              Experts en solutions d'éclairage depuis 1998. Nous accompagnons les architectes et les particuliers dans la création d'ambiances lumineuses uniques.
            </p>
            <div className="flex gap-6">
              <Instagram className="w-5 h-5 opacity-30 hover:opacity-100 cursor-pointer transition-opacity" />
              <Facebook className="w-5 h-5 opacity-30 hover:opacity-100 cursor-pointer transition-opacity" />
            </div>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-gold">Navigation</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">Collections</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Éclairage Décoratif</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Éclairage Technique</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Projets Spéciaux</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-8 text-gold">Contact</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li>Showroom Paris</li>
              <li>12 Rue de la Lumière, 75008</li>
              <li>contact@ilumio.fr</li>
              <li>+33 (0)1 23 45 67 89</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/20">
          <span>© 2026 ILUMIO ÉCLAIRAGE. TOUS DROITS RÉSERVÉS.</span>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
            <a href="#" className="hover:text-white transition-colors">CGV</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
