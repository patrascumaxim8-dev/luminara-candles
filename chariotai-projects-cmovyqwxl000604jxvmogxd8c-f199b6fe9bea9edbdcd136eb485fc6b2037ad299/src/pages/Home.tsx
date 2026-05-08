import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Moon, Sun, BrainCircuit } from "lucide-react";
import { FaInstagram } from "react-icons/fa6";
import { useCart } from "../context/CartContext";

const products = [
  {
    id: "focus-flame",
    name: "Focus Flame",
    ritual: "Deep Work & Study",
    price: "$48.00",
    image: "https://images.pexels.com/photos/7260338/pexels-photo-7260338.jpeg?auto=compress&cs=tinysrgb&h=800&w=600",
    icon: <BrainCircuit className="w-5 h-5" />,
    link: "https://luminara-6136.myshopify.com/products/morning-routine-candle-amber-bergamot?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web"
  },
  {
    id: "morning-signal",
    name: "Morning Signal",
    ritual: "Morning Routine",
    price: "$48.00",
    image: "https://images.pexels.com/photos/18960120/pexels-photo-18960120.jpeg?auto=compress&cs=tinysrgb&h=800&w=600",
    icon: <Sun className="w-5 h-5" />
  },
  {
    id: "slow-evening",
    name: "Slow Evening",
    ritual: "Calm & Reset",
    price: "$52.00",
    image: "https://images.pexels.com/photos/7671136/pexels-photo-7671136.jpeg?auto=compress&cs=tinysrgb&h=800&w=600",
    icon: <Moon className="w-5 h-5" />
  },
  {
    id: "midnight-reset",
    name: "Midnight Reset",
    ritual: "Sleep & Recovery",
    price: "$52.00",
    image: "https://images.pexels.com/photos/33447903/pexels-photo-33447903.jpeg?auto=compress&cs=tinysrgb&h=800&w=600",
    icon: <Sparkles className="w-5 h-5" />
  }
];

const ProductLink = ({ product, children }: { product: any; children: React.ReactNode }) =>
  product.link ? (
    <a href={product.link} target="_blank" rel="noopener noreferrer">{children}</a>
  ) : (
    <Link to={`/product/${product.id}`}>{children}</Link>
  );

const Home = () => {
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price.replace('$', '')),
      image: product.image,
      quantity: 1,
      ritual: product.ritual
    });
  };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src="https://images.pexels.com/photos/31321918/pexels-photo-31321918.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080"
            className="w-full h-full object-cover scale-105"
            alt="Luxury Candle Background"
          />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-20 px-6 max-w-4xl"
        >
          <span className="uppercase tracking-[0.4em] text-xs mb-8 block text-[#C8A96B]">Light the Habit.</span>
          <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-tight">
            Turn routines into <br /> <span className="italic text-[#C8A96B]">rituals.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-xl mx-auto font-light leading-relaxed">
            Scented candles designed as sensory cues for your most important daily actions. Your cue to begin.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              to="/shop" 
              className="px-12 py-5 bg-[#C8A96B] text-[#111111] text-sm tracking-[0.2em] uppercase font-bold hover:bg-[#F5F5F5] transition-all duration-500 w-full sm:w-auto"
            >
              Shop the Collection
            </Link>
            <Link 
              to="/rituals" 
              className="px-12 py-5 border border-white/20 text-white text-sm tracking-[0.2em] uppercase font-bold hover:bg-white hover:text-[#111111] transition-all duration-500 w-full sm:w-auto backdrop-blur-sm"
            >
              Our Philosophy
            </Link>
          </div>
        </motion.div>

        {/* Floating Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
        >
          <div className="w-px h-12 bg-[#C8A96B]/50 mb-4" />
          <span className="text-[10px] tracking-widest uppercase text-gray-400">Scroll</span>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-6 bg-[#111111]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <span className="text-[#C8A96B] uppercase tracking-[0.3em] text-[10px] font-bold mb-6 block">Psychology of Scent</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-snug">Designed for <br /> intentional living.</h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light">
                We believe that great things start with a signal. Our candles aren't just room fragrance; they are sensory anchors for your mind to enter a specific state of being.
              </p>
              <ul className="space-y-6">
                {[
                  "Light. Focus. Routine.",
                  "A scent for every ritual.",
                  "Burn into flow."
                ].map((item, i) => (
                  <li key={i} className="flex items-center space-x-4 text-sm tracking-widest uppercase">
                    <span className="w-6 h-[1px] bg-[#C8A96B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[4/5] bg-[#1A1A1A] overflow-hidden group"
            >
              <img 
                src="https://images.pexels.com/photos/33547748/pexels-photo-33547748.jpeg?auto=compress&cs=tinysrgb&h=1000&w=800" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-80"
                alt="Ritual Philosophy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-32 px-6 bg-[#1A1A1A]">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif mb-6 italic text-[#C8A96B]">The Ritual Guide.</h2>
              <p className="text-gray-400 font-light text-lg">Choose your next move. Every scent is a cue for a specific state of mind.</p>
            </div>
            <Link to="/shop" className="flex items-center space-x-4 group text-sm tracking-widest uppercase font-bold text-[#C8A96B]">
              <span>Explore all rituals</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <ProductLink product={product}>
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#111111] mb-6 border border-white/5">
                    <img 
                      src={product.image} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                      alt={product.name}
                    />
                    <div className="absolute top-6 left-6 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-[#C8A96B] border border-white/10">
                      {product.icon}
                    </div>
                    <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black/80 to-transparent">
                      <button 
                        onClick={(e) => handleQuickAdd(e, product)}
                        className="w-full py-3 bg-[#C8A96B] text-[#111111] text-[10px] font-bold uppercase tracking-widest"
                      >
                        Quick Add
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <span className="text-[10px] tracking-widest uppercase text-gray-500">{product.ritual}</span>
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-serif">{product.name}</h3>
                      <span className="text-sm font-light text-gray-400">{product.price}</span>
                    </div>
                  </div>
                </ProductLink>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="py-40 bg-[#111111] text-center px-6 relative overflow-hidden">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C8A96B]/5 blur-[120px] rounded-full" />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative z-10"
        >
          <h2 className="text-3xl md:text-5xl font-serif max-w-4xl mx-auto leading-relaxed mb-12">
            "We are what we repeatedly do. Excellence, then, is not an act, but a <span className="italic text-[#C8A96B]">habit</span>."
          </h2>
          <p className="text-[#C8A96B] uppercase tracking-[0.4em] text-xs font-bold">— Aristoteles</p>
        </motion.div>
      </section>

      {/* Instagram Grid */}
      <section className="bg-[#111111] border-t border-white/5">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
          {[
            "https://images.pexels.com/photos/36801962/pexels-photo-36801962.jpeg?auto=compress&cs=tinysrgb&h=400&w=400",
            "https://images.pexels.com/photos/7671136/pexels-photo-7671136.jpeg?auto=compress&cs=tinysrgb&h=400&w=400",
            "https://images.pexels.com/photos/7260338/pexels-photo-7260338.jpeg?auto=compress&cs=tinysrgb&h=400&w=400",
            "https://images.pexels.com/photos/18960120/pexels-photo-18960120.jpeg?auto=compress&cs=tinysrgb&h=400&w=400",
            "https://images.pexels.com/photos/33447903/pexels-photo-33447903.jpeg?auto=compress&cs=tinysrgb&h=400&w=400",
            "https://images.pexels.com/photos/31321918/pexels-photo-31321918.jpeg?auto=compress&cs=tinysrgb&h=400&w=400"
          ].map((url, i) => (
            <div key={i} className="aspect-square overflow-hidden group relative cursor-pointer">
              <img src={url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <FaInstagram className="text-white w-6 h-6" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;