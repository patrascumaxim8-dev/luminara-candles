import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Plus, Minus, BrainCircuit, Sparkles, Wind, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";

const productsData = {
  "focus-flame": {
    name: "Focus Flame",
    ritual: "Deep Work & Study",
    price: "$48.00",
    description: "Designed to help you enter a state of deep concentration. The 'Focus Flame' uses sensory cues to anchor your mind to the task at hand.",
    notes: "Rosemary, Lemon Peel, Peppermint, Sandalwood",
    burnTime: "50-60 Hours",
    purpose: "Light this candle 10 minutes before starting deep work. Let the scent signal your brain that it's time to focus.",
    images: [
      "https://images.pexels.com/photos/7260338/pexels-photo-7260338.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1000",
      "https://images.pexels.com/photos/31321918/pexels-photo-31321918.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1000"
    ],
    icon: <BrainCircuit className="w-6 h-6" />
  },
  "morning-signal": {
    name: "Morning Signal",
    ritual: "Morning Routine",
    price: "$48.00",
    description: "A bright, crisp signal for the start of your day. Designed to accompany your morning tea, journaling, or movement practice.",
    notes: "Bergamot, Fresh Linen, Sea Salt, White Tea",
    burnTime: "50-60 Hours",
    purpose: "Light upon waking or during your first morning beverage. Use the scent to ground yourself before the day begins.",
    images: [
      "https://images.pexels.com/photos/18960120/pexels-photo-18960120.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1000",
      "https://images.pexels.com/photos/33547748/pexels-photo-33547748.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1000"
    ],
    icon: <Sparkles className="w-6 h-6" />
  }
};

const ProductDetail = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useCart();

  const product = productsData[id as keyof typeof productsData] || productsData["focus-flame"];

  const handleAddToCart = () => {
    addToCart({
      id: id || "focus-flame",
      name: product.name,
      price: parseFloat(product.price.replace('$', '')),
      image: product.images[0],
      quantity: quantity,
      ritual: product.ritual
    });
  };

  return (
    <div className="pt-32 pb-24 px-6 bg-[#111111]">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-[4/5] bg-[#1A1A1A] overflow-hidden border border-white/5"
            >
              <img 
                src={product.images[activeImage]} 
                className="w-full h-full object-cover"
                alt={product.name}
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square bg-[#1A1A1A] border ${activeImage === idx ? "border-[#C8A96B]" : "border-white/5"} overflow-hidden transition-colors`}
                >
                  <img src={img} className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center space-x-4 mb-6">
              <span className="w-10 h-10 rounded-full bg-[#C8A96B]/10 flex items-center justify-center text-[#C8A96B]">
                {product.icon}
              </span>
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#C8A96B]">{product.ritual}</span>
            </div>
            
            <h1 className="text-5xl font-serif mb-4 italic">{product.name}</h1>
            <p className="text-2xl font-light text-gray-400 mb-8">{product.price}</p>
            
            <div className="space-y-8 mb-12 border-t border-white/10 pt-8">
              <p className="text-gray-300 leading-relaxed font-light text-lg">
                {product.description}
              </p>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-[10px] tracking-widest uppercase text-gray-500 font-bold mb-3">Notes</h4>
                  <p className="text-sm italic">{product.notes}</p>
                </div>
                <div>
                  <h4 className="text-[10px] tracking-widest uppercase text-gray-500 font-bold mb-3">Burn Time</h4>
                  <p className="text-sm">{product.burnTime}</p>
                </div>
              </div>

              <div>
                <h4 className="text-[10px] tracking-widest uppercase text-gray-500 font-bold mb-3">The Ritual</h4>
                <p className="text-sm leading-relaxed text-gray-400">{product.purpose}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="flex items-center border border-white/10 h-14">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-6 hover:text-[#C8A96B] transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-sm font-bold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-6 hover:text-[#C8A96B] transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-grow h-14 bg-[#C8A96B] text-[#111111] font-bold uppercase tracking-[0.2em] text-xs hover:bg-[#F5F5F5] transition-all duration-300"
              >
                Add to Ritual Bag
              </button>
            </div>
          </div>
        </div>

        {/* Suggestion Section */}
        <section className="border-t border-white/10 pt-24">
          <h2 className="text-3xl font-serif mb-12 italic text-center text-[#C8A96B]">Complementary Rituals</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-[#1A1A1A] mb-6 overflow-hidden">
                  <img src="https://images.pexels.com/photos/7671136/pexels-photo-7671136.jpeg?auto=compress&cs=tinysrgb&h=800&w=600" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                </div>
                <h4 className="text-lg font-serif mb-1 italic">Slow Evening</h4>
                <p className="text-xs tracking-widest uppercase text-gray-500">$52.00</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;