import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <div className="bg-[#111111] min-h-screen pt-32 pb-24 px-6">
      <div className="container mx-auto max-w-5xl">
        <header className="mb-16">
          <h1 className="text-4xl md:text-6xl font-serif italic mb-4">Your Ritual Bag.</h1>
          <p className="text-gray-400 font-light">
            {items.length === 0 ? "Your bag is empty." : `${items.length} items preparing for your rituals.`}
          </p>
        </header>

        {items.length === 0 ? (
          <div className="text-center py-24 border border-white/5 bg-[#1A1A1A]">
            <p className="text-gray-400 mb-8 font-light text-lg">You haven't selected any rituals yet.</p>
            <Link 
              to="/shop" 
              className="inline-flex items-center space-x-3 px-8 py-4 bg-[#C8A96B] text-[#111111] text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#F5F5F5] transition-colors"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-8">
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-white/10 text-[10px] tracking-widest uppercase text-gray-500 font-bold">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-2 text-right">Price</div>
                <div className="col-span-1"></div>
              </div>

              <AnimatePresence>
                {items.map((item) => (
                  <motion.div 
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-6 border-b border-white/5"
                  >
                    <div className="md:col-span-6 flex items-center space-x-6">
                      <div className="w-24 h-32 bg-[#1A1A1A] shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-80" />
                      </div>
                      <div>
                        <span className="text-[10px] tracking-widest uppercase text-[#C8A96B] mb-1 block">{item.ritual}</span>
                        <Link to={`/product/${item.id}`} className="text-xl font-serif hover:text-[#C8A96B] transition-colors">{item.name}</Link>
                        <p className="text-gray-400 text-sm mt-1">${item.price.toFixed(2)}</p>
                      </div>
                    </div>

                    <div className="md:col-span-3 flex justify-center">
                      <div className="flex items-center border border-white/10 h-10 w-32">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-4 hover:text-[#C8A96B] transition-colors text-gray-400"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="flex-1 text-center text-xs font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-4 hover:text-[#C8A96B] transition-colors text-gray-400"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-2 text-right">
                      <span className="text-lg font-light">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>

                    <div className="md:col-span-1 flex justify-end md:justify-center">
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-500 hover:text-red-400 transition-colors p-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-[#1A1A1A] p-8 border border-white/5 sticky top-32">
                <h3 className="text-xl font-serif mb-6 italic">Order Summary</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-400">
                    <span>Shipping</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex justify-between">
                    <span className="font-serif text-lg">Total</span>
                    <span className="font-serif text-lg text-[#C8A96B]">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button className="w-full h-14 bg-[#C8A96B] text-[#111111] font-bold uppercase tracking-[0.2em] text-xs hover:bg-[#F5F5F5] transition-all duration-300">
                  Proceed to Checkout
                </button>
                <div className="mt-6 flex items-center justify-center space-x-2 text-[10px] tracking-widest uppercase text-gray-500">
                  <span>Secure Checkout</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;