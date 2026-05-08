import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BrainCircuit, Sun, Moon, Sparkles, Filter } from "lucide-react";
import { useCart } from "../context/CartContext";

const products = [
  {
    id: "focus-flame",
    name: "Focus Flame",
    ritual: "Deep Work",
    category: "focus",
    price: "$48.00",
    image: "https://images.pexels.com/photos/7260338/pexels-photo-7260338.jpeg?auto=compress&cs=tinysrgb&h=800&w=600",
    icon: <BrainCircuit className="w-5 h-5" />,
    link: "https://luminara-6136.myshopify.com/products/morning-routine-candle-amber-bergamot?utm_source=copyToPasteBoard&utm_medium=product-links&utm_content=web"
  },
  {
    id: "morning-signal",
    name: "Morning Signal",
    ritual: "Morning Routine",
    category: "morning",
    price: "$48.00",
    image: "https://images.pexels.com/photos/18960120/pexels-photo-18960120.jpeg?auto=compress&cs=tinysrgb&h=800&w=600",
    icon: <Sun className="w-5 h-5" />
  },
  {
    id: "slow-evening",
    name: "Slow Evening",
    ritual: "Calm & Reset",
    category: "calm",
    price: "$52.00",
    image: "https://images.pexels.com/photos/7671136/pexels-photo-7671136.jpeg?auto=compress&cs=tinysrgb&h=800&w=600",
    icon: <Moon className="w-5 h-5" />
  },
  {
    id: "midnight-reset",
    name: "Midnight Reset",
    ritual: "Sleep & Recovery",
    category: "calm",
    price: "$52.00",
    image: "https://images.pexels.com/photos/33447903/pexels-photo-33447903.jpeg?auto=compress&cs=tinysrgb&h=800&w=600",
    icon: <Sparkles className="w-5 h-5" />
  },
  {
    id: "ritual-no-01",
    name: "Ritual No. 01",
    ritual: "Deep Meditation",
    category: "morning",
    price: "$48.00",
    image: "https://images.pexels.com/photos/33547748/pexels-photo-33547748.jpeg?auto=compress&cs=tinysrgb&h=800&w=600",
    icon: <Sparkles className="w-5 h-5" />
  },
  {
    id: "deep-work",
    name: "Deep Work",
    ritual: "Intense Focus",
    category: "focus",
    price: "$56.00",
    image: "https://images.pexels.com/photos/31321918/pexels-photo-31321918.jpeg?auto=compress&cs=tinysrgb&h=800&w=600",
    icon: <BrainCircuit className="w-5 h-5" />
  }
];

const categories = [
  { id: "all", name: "All Rituals" },
  { id: "morning", name: "Morning Routine" },
  { id: "focus", name: "Focus & Study" },
  { id: "calm", name: "Calm & Reset" },
];

const ProductLink = ({ product, children }: { product: any; children: React.ReactNode }) =>
  product.link ? (
    <a href={product.link} target="_blank" rel="noopener noreferrer">{children}</a>
  ) : (
    <Link to={`/product/${product.id}`}>{children}</Link>
  );

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const { addToCart } = useCart();

  const filteredProducts = activeCategory === "all" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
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
    <div className="pt-32 pb-24 px-6 bg-[#111111]">
      <div className="container mx-auto">
        <header className="mb-16">
          <span className="text-[#C8A96B] uppercase tracking-[0.4em] text-[10px] font-bold mb-4 block">The Collection</span>
          <h1 className="text-5xl md:text-6xl font-serif mb-8">Choose your <span className="italic">ritual.</span></h1>
          
          <div className="flex flex-wrap items-center gap-6 border-b border-white/10 pb-8">
            <div className="flex items-center space-x-2 mr-8 text-gray-500">
              <Filter className="w-4 h-4" />
              <span className="text-xs uppercase tracking-widest font-bold">Filter By:</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs uppercase tracking-[0.2em] transition-colors py-2 relative ${
                  activeCategory === cat.id ? "text-[#C8A96B]" : "text-gray-400 hover:text-white"
                }`}
              >
                {cat.name}
                {activeCategory === cat.id && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#C8A96B]"
                  />
                )}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredProducts.map((product, idx) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group"
            >
              <ProductLink product={product}>
                <div className="relative aspect-[4/5] overflow-hidden bg-[#1A1A1A] mb-6 border border-white/5">
                  <img 
                    src={product.image} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 opacity-90"
                    alt={product.name}
                  />
                  <div className="absolute top-6 left-6 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-[#C8A96B] border border-white/10">
                    {product.icon}
                  </div>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] tracking-widest uppercase text-gray-500 block mb-1">{product.ritual}</span>
                      <h3 className="text-xl font-serif">{product.name}</h3>
                    </div>
                    <span className="text-lg font-light text-[#C8A96B]">{product.price}</span>
                  </div>
                  <button 
                    onClick={(e) => handleAddToCart(e, product)}
                    className="w-full py-4 border border-[#C8A96B]/20 text-[#C8A96B] text-[10px] font-bold uppercase tracking-[0.2em] group-hover:bg-[#C8A96B] group-hover:text-[#111111] transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                </div>
              </ProductLink>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;