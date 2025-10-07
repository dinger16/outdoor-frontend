import React, { useState } from 'react';
import { ShoppingCart, User, Search, Menu, X, ChevronRight, Truck, LogOut } from 'lucide-react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products = [
    { id: 1, name: 'Heritage Fly Reel', category: 'fishing', price: 895, image: 'https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=800&q=80', description: 'Precision-machined aluminum fly reel with sealed drag system' },
    { id: 2, name: 'Alpine Waders', category: 'hunting', price: 649, image: 'https://images.unsplash.com/photo-1445264718234-548b0762a6aa?w=800&q=80', description: 'Breathable neoprene waders with reinforced knees' },
    { id: 3, name: 'Expedition Fly Rod', category: 'fishing', price: 1245, image: 'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=800&q=80', description: 'Four-piece graphite fly rod, 9ft 5wt' },
    { id: 4, name: 'Marsh Pro Jacket', category: 'hunting', price: 425, image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&q=80', description: 'Waterproof hunting jacket with silent fabric technology' },
    { id: 5, name: 'Premium Fly Line', category: 'fishing', price: 125, image: 'https://images.unsplash.com/photo-1515444744559-7be63e1600de?w=800&q=80', description: 'Weight-forward floating fly line for all conditions' },
    { id: 6, name: 'Duck Call Collection', category: 'hunting', price: 285, image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80', description: 'Hand-tuned acrylic duck calls, set of three' },
    { id: 7, name: 'Riverstone Vest', category: 'fishing', price: 345, image: 'https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=800&q=80', description: 'Technical fishing vest with fourteen pockets' },
    { id: 8, name: 'Blind Bag System', category: 'hunting', price: 395, image: 'https://images.unsplash.com/photo-1484980972926-edee96e0960d?w=800&q=80', description: 'Modular waterproof bag system for duck hunting' },
  ];

  const blogPosts = [
    { id: 1, title: 'Spring Hatch Guide: Western Rivers', author: 'James Mitchell', date: 'Oct 5, 2025', image: 'https://images.unsplash.com/photo-1503149779833-1de50ebe5f8a?w=800&q=80', excerpt: 'As winter releases its grip on the high country, western rivers come alive with the season\'s first hatches...' },
    { id: 2, title: 'Duck Hunting in the Delta', author: 'Sarah Crawford', date: 'Oct 3, 2025', image: 'https://images.unsplash.com/photo-1568515387631-c82cdcf2494d?w=800&q=80', excerpt: 'The marshlands of the Mississippi Delta offer some of the most storied waterfowl hunting in North America...' },
    { id: 3, title: 'Essential Gear for Alpine Fishing', author: 'Michael Torres', date: 'Sep 28, 2025', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80', excerpt: 'When venturing above treeline in pursuit of native cutthroat, careful gear selection becomes paramount...' },
  ];

  const orders = [
    { id: 'ORD-2847', date: 'Sep 28, 2025', status: 'Delivered', total: 1870, items: 3, tracking: 'TRK8392847293' },
    { id: 'ORD-2756', date: 'Aug 15, 2025', status: 'Delivered', total: 425, items: 1, tracking: 'TRK8392745628' },
  ];

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item => item.id === productId ? { ...item, quantity: newQuantity } : item));
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesCategory;
  });

  const Header = () => (
    <header className="bg-stone-900 text-stone-100 sticky top-0 z-50 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="lg:hidden">
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <div className="flex-1 flex justify-center lg:justify-start">
            <button onClick={() => setCurrentPage('home')} className="text-2xl font-light tracking-widest">
              WILDERNESS & WATER
            </button>
          </div>

          <nav className="hidden lg:flex items-center space-x-8 text-sm tracking-wide">
            <button onClick={() => { setCurrentPage('shop'); setSelectedCategory('fishing'); }} className="hover:text-amber-600 transition">FLY FISHING</button>
            <button onClick={() => { setCurrentPage('shop'); setSelectedCategory('hunting'); }} className="hover:text-amber-600 transition">HUNTING</button>
            <button onClick={() => setCurrentPage('blog')} className="hover:text-amber-600 transition">JOURNAL</button>
            <button onClick={() => setCurrentPage('about')} className="hover:text-amber-600 transition">ABOUT</button>
          </nav>

          <div className="flex items-center space-x-6">
            <button className="hover:text-amber-600 transition hidden sm:block">
              <Search size={20} />
            </button>
            <button onClick={() => user ? setCurrentPage('account') : setCurrentPage('login')} className="hover:text-amber-600 transition">
              <User size={20} />
            </button>
            <button onClick={() => setCurrentPage('cart')} className="hover:text-amber-600 transition relative">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {showMobileMenu && (
        <div className="lg:hidden border-t border-stone-800 bg-stone-900">
          <nav className="px-4 py-4 space-y-3">
            <button onClick={() => { setCurrentPage('shop'); setSelectedCategory('fishing'); setShowMobileMenu(false); }} className="block w-full text-left py-2 hover:text-amber-600">FLY FISHING</button>
            <button onClick={() => { setCurrentPage('shop'); setSelectedCategory('hunting'); setShowMobileMenu(false); }} className="block w-full text-left py-2 hover:text-amber-600">HUNTING</button>
            <button onClick={() => { setCurrentPage('blog'); setShowMobileMenu(false); }} className="block w-full text-left py-2 hover:text-amber-600">JOURNAL</button>
            <button onClick={() => { setCurrentPage('about'); setShowMobileMenu(false); }} className="block w-full text-left py-2 hover:text-amber-600">ABOUT</button>
          </nav>
        </div>
      )}
    </header>
  );

  const HomePage = () => (
    <div className="bg-stone-50">
      <div className="relative h-screen">
        <img src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1920&q=80" alt="Hero" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl md:text-7xl font-light tracking-widest mb-6">FALL COLLECTION</h1>
            <p className="text-xl md:text-2xl font-light mb-8 tracking-wide">Where Heritage Meets the Wild</p>
            <button onClick={() => setCurrentPage('shop')} className="bg-white text-stone-900 px-12 py-4 text-sm tracking-widest hover:bg-amber-600 hover:text-white transition">
              EXPLORE
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative group cursor-pointer overflow-hidden" onClick={() => { setCurrentPage('shop'); setSelectedCategory('fishing'); }}>
            <img src="https://images.unsplash.com/photo-1503149779833-1de50ebe5f8a?w=1200&q=80" alt="Fly Fishing" className="w-full h-96 object-cover group-hover:scale-105 transition duration-700" />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition flex items-end">
              <div className="p-8 text-white">
                <h3 className="text-3xl font-light tracking-widest mb-2">FLY FISHING</h3>
                <p className="text-sm tracking-wide">Precision Crafted for the River</p>
              </div>
            </div>
          </div>
          <div className="relative group cursor-pointer overflow-hidden" onClick={() => { setCurrentPage('shop'); setSelectedCategory('hunting'); }}>
            <img src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1200&q=80" alt="Hunting" className="w-full h-96 object-cover group-hover:scale-105 transition duration-700" />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition flex items-end">
              <div className="p-8 text-white">
                <h3 className="text-3xl font-light tracking-widest mb-2">WATERFOWL</h3>
                <p className="text-sm tracking-wide">Built for the Marsh</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-stone-900 text-stone-100 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-light tracking-widest mb-6">CRAFTSMANSHIP</h2>
          <p className="text-lg font-light max-w-3xl mx-auto leading-relaxed">
            Every piece is thoughtfully designed and meticulously crafted to endure the elements and honor the traditions of outdoor pursuits.
          </p>
        </div>
      </div>
    </div>
  );

  const ShopPage = () => (
    <div className="min-h-screen bg-stone-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-light tracking-widest mb-8">COLLECTION</h1>
          
          <div className="flex flex-wrap gap-4 mb-8">
            <button onClick={() => setSelectedCategory('all')} className={`px-6 py-2 text-sm tracking-wide transition ${selectedCategory === 'all' ? 'bg-stone-900 text-white' : 'bg-white text-stone-900 hover:bg-stone-200'}`}>
              ALL
            </button>
            <button onClick={() => setSelectedCategory('fishing')} className={`px-6 py-2 text-sm tracking-wide transition ${selectedCategory === 'fishing' ? 'bg-stone-900 text-white' : 'bg-white text-stone-900 hover:bg-stone-200'}`}>
              FLY FISHING
            </button>
            <button onClick={() => setSelectedCategory('hunting')} className={`px-6 py-2 text-sm tracking-wide transition ${selectedCategory === 'hunting' ? 'bg-stone-900 text-white' : 'bg-white text-stone-900 hover:bg-stone-200'}`}>
              HUNTING
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white group cursor-pointer">
              <div className="relative overflow-hidden mb-4">
                <img src={product.image} alt={product.name} className="w-full h-80 object-cover group-hover:scale-105 transition duration-700" />
                <button onClick={() => addToCart(product)} className="absolute bottom-4 left-4 right-4 bg-white text-stone-900 py-3 text-sm tracking-widest opacity-0 group-hover:opacity-100 transition hover:bg-amber-600 hover:text-white">
                  ADD TO CART
                </button>
              </div>
              <div className="px-4 pb-6">
                <h3 className="text-lg font-light tracking-wide mb-2">{product.name}</h3>
                <p className="text-sm text-stone-600 mb-3">{product.description}</p>
                <p className="text-lg font-light">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CartPage = () => (
    <div className="min-h-screen bg-stone-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-light tracking-widest mb-12">SHOPPING CART</h1>
        
        {cart.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart size={64} className="mx-auto text-stone-300 mb-4" />
            <p className="text-xl text-stone-600 mb-8">Your cart is empty</p>
            <button onClick={() => setCurrentPage('shop')} className="bg-stone-900 text-white px-8 py-3 text-sm tracking-widest hover:bg-amber-600 transition">
              CONTINUE SHOPPING
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="bg-white p-6 flex items-center gap-6">
                  <img src={item.image} alt={item.name} className="w-24 h-24 object-cover" />
                  <div className="flex-1">
                    <h3 className="text-lg font-light tracking-wide mb-1">{item.name}</h3>
                    <p className="text-stone-600 mb-2">${item.price}</p>
                    <div className="flex items-center gap-3">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 bg-stone-100 hover:bg-stone-200">-</button>
                      <span className="w-12 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 bg-stone-100 hover:bg-stone-200">+</button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg mb-2">${item.price * item.quantity}</p>
                    <button onClick={() => removeFromCart(item.id)} className="text-sm text-stone-600 hover:text-red-600">Remove</button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="lg:col-span-1">
              <div className="bg-white p-6 sticky top-24">
                <h3 className="text-xl font-light tracking-wide mb-6">ORDER SUMMARY</h3>
                <div className="space-y-3 mb-6 pb-6 border-b border-stone-200">
                  <div className="flex justify-between">
                    <span className="text-stone-600">Subtotal</span>
                    <span>${cartTotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-600">Shipping</span>
                    <span className="text-sm">Calculated at checkout</span>
                  </div>
                </div>
                <div className="flex justify-between text-lg mb-8">
                  <span className="font-light">Total</span>
                  <span className="font-light">${cartTotal}</span>
                </div>
                <button className="w-full bg-stone-900 text-white py-4 text-sm tracking-widest hover:bg-amber-600 transition">
                  CHECKOUT
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const LoginPage = () => (
    <div className="min-h-screen bg-stone-50 py-12">
      <div className="max-w-md mx-auto px-4">
        <h1 className="text-4xl font-light tracking-widest mb-12 text-center">ACCOUNT</h1>
        <div className="bg-white p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-light tracking-wide mb-6">Sign In</h2>
            <div className="space-y-4">
              <input type="email" placeholder="Email" className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-stone-900" />
              <input type="password" placeholder="Password" className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-stone-900" />
              <button onClick={() => setUser({ name: 'John Ashworth', email: 'john@example.com' })} className="w-full bg-stone-900 text-white py-3 text-sm tracking-widest hover:bg-amber-600 transition">
                SIGN IN
              </button>
            </div>
          </div>
          <div className="pt-8 border-t border-stone-200">
            <h2 className="text-2xl font-light tracking-wide mb-6">Create Account</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Full Name" className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-stone-900" />
              <input type="email" placeholder="Email" className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-stone-900" />
              <input type="password" placeholder="Password" className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-stone-900" />
              <button onClick={() => setUser({ name: 'New User', email: 'newuser@example.com' })} className="w-full bg-white text-stone-900 py-3 text-sm tracking-widest border border-stone-900 hover:bg-stone-900 hover:text-white transition">
                CREATE ACCOUNT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const AccountPage = () => (
    <div className="min-h-screen bg-stone-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-light tracking-widest">MY ACCOUNT</h1>
          <button onClick={() => setUser(null)} className="flex items-center gap-2 text-stone-600 hover:text-stone-900">
            <LogOut size={20} />
            <span className="text-sm tracking-wide">SIGN OUT</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6">
            <h3 className="text-lg font-light tracking-wide mb-4">PROFILE</h3>
            <p className="text-stone-900 mb-1">{user?.name}</p>
            <p className="text-stone-600 text-sm">{user?.email}</p>
          </div>
          <div className="bg-white p-6">
            <h3 className="text-lg font-light tracking-wide mb-4">SHIPPING ADDRESS</h3>
            <p className="text-stone-600 text-sm">1847 River Bend Road</p>
            <p className="text-stone-600 text-sm">Jackson, WY 83001</p>
          </div>
          <div className="bg-white p-6">
            <h3 className="text-lg font-light tracking-wide mb-4">PAYMENT</h3>
            <p className="text-stone-600 text-sm">Visa ending in 4242</p>
            <p className="text-stone-600 text-sm">Expires 12/26</p>
          </div>
        </div>

        <div className="bg-white p-8">
          <h2 className="text-2xl font-light tracking-wide mb-8">ORDER HISTORY</h2>
          <div className="space-y-6">
            {orders.map(order => (
              <div key={order.id} className="border-b border-stone-200 pb-6 last:border-0">
                <div className="flex flex-wrap justify-between items-start mb-4">
                  <div>
                    <p className="text-lg font-light mb-1">Order {order.id}</p>
                    <p className="text-sm text-stone-600">{order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg mb-1">${order.total}</p>
                    <span className={`inline-block px-3 py-1 text-xs tracking-wide ${order.status === 'Delivered' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <Truck size={16} />
                  <span>Tracking: {order.tracking}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const BlogPage = () => (
    <div className="min-h-screen bg-stone-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-light tracking-widest mb-12">JOURNAL</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map(post => (
            <div key={post.id} className="bg-white group cursor-pointer">
              <img src={post.image} alt={post.title} className="w-full h-64 object-cover group-hover:opacity-90 transition" />
              <div className="p-6">
                <p className="text-xs tracking-widest text-stone-600 mb-2">{post.date}</p>
                <h3 className="text-xl font-light tracking-wide mb-3">{post.title}</h3>
                <p className="text-sm text-stone-600 mb-4 leading-relaxed">{post.excerpt}</p>
                <button className="flex items-center gap-2 text-sm tracking-wide hover:text-amber-600 transition">
                  READ MORE <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="min-h-screen bg-stone-50">
      <div className="relative h-96">
        <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80" alt="About" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-5xl font-light tracking-widest text-white">OUR STORY</h1>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="space-y-8">
          <p className="text-xl font-light leading-relaxed">
            Born from a reverence for wild places and the traditions that connect us to them, Wilderness & Water crafts equipment for those who understand that the pursuit is as meaningful as the catch.
          </p>
          <p className="text-lg font-light leading-relaxed text-stone-700">
            Since 1987, we have maintained an uncompromising commitment to quality, working with master craftsmen and employing time-honored techniques alongside modern innovation. Each piece is designed to perform flawlessly in demanding conditions while honoring the aesthetic refinement of a bygone era.
          </p>
          <p className="text-lg font-light leading-relaxed text-stone-700">
            Our workshops remain in the American West, where proximity to the rivers and marshlands we serve informs every design decision. We believe that exceptional equipment enhances the experience without overwhelming it—allowing nature to remain the centerpiece of every adventure.
          </p>
        </div>
      </div>
    </div>
  );

  const Footer = () => (
    <footer className="bg-stone-900 text-stone-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h4 className="text-stone-100 font-light tracking-widest mb-4">WILDERNESS & WATER</h4>
            <p className="text-sm leading-relaxed">Crafting excellence for the discerning outdoorsman since 1987.</p>
          </div>
          <div>
            <h4 className="text-stone-100 font-light tracking-wide mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => { setCurrentPage('shop'); setSelectedCategory('fishing'); }} className="hover:text-amber-600 transition">Fly Fishing</button></li>
              <li><button onClick={() => { setCurrentPage('shop'); setSelectedCategory('hunting'); }} className="hover:text-amber-600 transition">Waterfowl</button></li>
              <li><button className="hover:text-amber-600 transition">New Arrivals</button></li>
              <li><button className="hover:text-amber-600 transition">Sale</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-stone-100 font-light tracking-wide mb-4">Information</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setCurrentPage('about')} className="hover:text-amber-600 transition">About Us</button></li>
              <li><button className="hover:text-amber-600 transition">Shipping</button></li>
              <li><button className="hover:text-amber-600 transition">Returns</button></li>
              <li><button className="hover:text-amber-600 transition">Contact</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-stone-100 font-light tracking-wide mb-4">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-amber-600 transition cursor-pointer">Instagram</li>
              <li className="hover:text-amber-600 transition cursor-pointer">Facebook</li>
              <li className="hover:text-amber-600 transition cursor-pointer">Newsletter</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-stone-800 pt-8 text-center text-sm">
          <p>&copy; 2025 Wilderness & Water. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'shop' && <ShopPage />}
        {currentPage === 'cart' && <CartPage />}
        {currentPage === 'login' && <LoginPage />}
        {currentPage === 'account' && user && <AccountPage />}
        {currentPage === 'blog' && <BlogPage />}
        {currentPage === 'about' && <AboutPage />}
      </main>
      <Footer />
    </div>
  );
};

export default App;