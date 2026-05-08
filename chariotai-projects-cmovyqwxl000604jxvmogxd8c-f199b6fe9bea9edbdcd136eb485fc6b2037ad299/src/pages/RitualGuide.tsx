import React from "react";
import { motion } from "framer-motion";
import { Sun, BrainCircuit, Moon, Sparkles, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const rituals = [
  {
    title: "The Morning Cue",
    time: "6:00 AM - 9:00 AM",
    description: "Start your day with intention. The Morning Signal candle is designed to ground you before the digital world demands your attention.",
    steps: [
      "Light the candle upon waking or while brewing your first beverage.",
      "Spend 5 minutes in silence, journaling, or mindful movement.",
      "Set your single most important intention for the day.",
      "Extinguish the flame to signal the official start of your active morning."
    ],
    icon: <Sun className="w-8 h-8 text-[#C8A96B]" />,
    candle: "Morning Signal",
    image: "https://images.pexels.com/photos/18960120/pexels-photo-18960120.jpeg?auto=compress&cs=tinysrgb&h=800&w=600"
  },
  {
    title: "Deep Work Protocol",
    time: "9:00 AM - 5:00 PM",
    description: "Enter flow state faster. The Focus Flame acts as a sensory anchor, training your brain to ignore distractions and dive deep.",
    steps: [
      "Clear your physical workspace of clutter.",
      "Light the Focus Flame as you open your primary work application.",
      "Commit to 90 minutes of uninterrupted concentration.",
      "The scent of rosemary and lemon peel will keep your cognitive focus sharp."
    ],
    icon: <BrainCircuit className="w-8 h-8 text-[#C8A96B]" />,
    candle: "Focus Flame",
    image: "https://images.pexels.com/photos/7260338/pexels-photo-7260338.jpeg?auto=compress&cs=tinysrgb&h=800&w=600"
  },
  {
    title: "The Evening Wind-Down",
    time: "8:00 PM - 10:00 PM",
    description: "Signal to your nervous system that the day is done. Transition from productivity to recovery with the Slow Evening ritual.",
    steps: [
      "Dim the overhead lights and light the Slow Evening candle.",
      "Exchange digital screens for a physical book or conversation.",
      "Let the notes of sandalwood and lavender promote natural melatonin production.",
      "Prepare your body for restorative sleep."
    ],
    icon: <Moon className="w-8 h-8 text-[#C8A96B]" />,
    candle: "Slow Evening",
    image: "https://images.pexels.com/photos/7671136/pexels-photo-7671136.jpeg?auto=compress&cs=tinysrgb&h=800&w=600"
  }
];

const RitualGuide = () => {
  return (
    <div className="bg-[#111111] pt-32 pb-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <header className="text-center mb-32">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#C8A96B] uppercase tracking-[0.5em] text-[10px] font-bold mb-6 block"
          >
            The Practice
          </motion.span>
          <h1 className="text-5xl md:text-7xl font-serif italic mb-8 text-white">How to <span className="text-[#C8A96B]">Ritual.</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            A guide to using Luminara candles as sensory triggers for your most productive and peaceful states of mind.
          </p>
        </header>

        <div className="space-y-40">
          {rituals.map((ritual, idx) => (
            <motion.section 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-24 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="flex items-center space-x-4 mb-6">
                  {ritual.icon}
                  <span className="text-xs uppercase tracking-widest text-[#C8A96B] font-bold">{ritual.time}</span>
                </div>
                <h2 className="text-4xl font-serif mb-6 text-white italic">{ritual.title}</h2>
                <p className="text-gray-300 text-lg leading-relaxed mb-10 font-light">
                  {ritual.description}
                </p>
                <div className="space-y-6 mb-12">
                  {ritual.steps.map((step, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <span className="text-[#C8A96B] font-serif text-xl italic leading-none">{i + 1}.</span>
                      <p className="text-gray-400 text-sm leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
                <Link to="/shop" className="inline-flex items-center space-x-3 text-[#C8A96B] uppercase tracking-[0.2em] text-xs font-bold hover:text-white transition-colors group">
                  <span>Shop the {ritual.candle}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
              <div className={`relative aspect-[4/5] bg-[#1A1A1A] border border-white/5 overflow-hidden ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <img src={ritual.image} className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-1000" alt={ritual.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </motion.section>
          ))}
        </div>

        <section className="mt-40 p-16 bg-[#1A1A1A] border border-white/5 text-center relative overflow-hidden">
           {/* Subtle glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#C8A96B]/10 blur-[100px] rounded-full" />
          
          <h2 className="text-3xl md:text-4xl font-serif mb-8 text-white relative z-10 italic">Your custom ritual awaits.</h2>
          <p className="text-gray-400 mb-12 max-w-xl mx-auto relative z-10 font-light">
            Don't see a ritual that fits your lifestyle? Explore our full collection and create your own sensory cues for the moments that matter most to you.
          </p>
          <Link to="/shop" className="relative z-10 px-12 py-5 bg-[#C8A96B] text-[#111111] text-xs tracking-[0.2em] uppercase font-bold hover:bg-[#F5F5F5] transition-all duration-300">
            Explore All Rituals
          </Link>
        </section>
      </div>
    </div>
  );
};

export default RitualGuide;