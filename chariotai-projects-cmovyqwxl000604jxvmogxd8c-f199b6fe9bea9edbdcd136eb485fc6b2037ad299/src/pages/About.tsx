import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="bg-[#111111] pt-32 pb-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <header className="text-center mb-32">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#C8A96B] uppercase tracking-[0.5em] text-[10px] font-bold mb-6 block"
          >
            The Brand Story
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-serif italic mb-8"
          >
            Luminara.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed"
          >
            We don't sell candles. We sell anchors. Sensory cues for the mind to navigate the day with intention.
          </motion.p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-40">
          <div>
            <h2 className="text-4xl font-serif mb-8 text-[#C8A96B]">The Philosophy</h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-6 font-light">
              Modern life is full of noise. We believe that to find flow, focus, or peace, we need more than just willpower. We need rituals.
            </p>
            <p className="text-gray-400 leading-relaxed font-light">
              Our journey started with a simple question: How can we use the power of scent to automate good habits? By pairing specific complex fragrances with specific daily routines, we create a Pavlovian response. When the wick is lit, the brain knows what to do next.
            </p>
          </div>
          <div className="aspect-square bg-[#1A1A1A] relative overflow-hidden border border-white/5">
            <img 
              src="https://images.pexels.com/photos/7260338/pexels-photo-7260338.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1000" 
              className="w-full h-full object-cover opacity-80"
              alt="Philosopy"
            />
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-40">
          {[
            {
              title: "Ethical Sourcing",
              desc: "Every component of our candles, from the lead-free cotton wicks to our sustainable soy wax, is ethically and transparently sourced."
            },
            {
              title: "Complex Fragrance",
              desc: "We work with master perfumers to create scents that are multi-layered, evolving over the course of your ritual."
            },
            {
              title: "Minimalist Design",
              desc: "A luxury aesthetic that fits seamlessly into any workspace or home, designed to be seen but not to distract."
            }
          ].map((item, idx) => (
            <div key={idx} className="p-12 bg-[#1A1A1A] border border-white/5">
              <h3 className="text-xl font-serif mb-6 text-[#C8A96B]">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">{item.desc}</p>
            </div>
          ))}
        </section>

        <section className="text-center py-32 border-t border-white/10">
          <h2 className="text-4xl font-serif mb-12 italic">Join the Movement.</h2>
          <p className="text-gray-400 mb-12 max-w-xl mx-auto uppercase tracking-widest text-xs leading-loose">
            "Light your next move. <br /> Ritual is a state of mind."
          </p>
          <div className="flex justify-center space-x-12">
            <div className="text-center">
              <span className="block text-3xl font-serif text-[#C8A96B] mb-2">12k+</span>
              <span className="text-[10px] tracking-widest uppercase text-gray-500">Rituals Started</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl font-serif text-[#C8A96B] mb-2">98%</span>
              <span className="text-[10px] tracking-widest uppercase text-gray-500">Focus Improved</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl font-serif text-[#C8A96B] mb-2">24</span>
              <span className="text-[10px] tracking-widest uppercase text-gray-500">Unique Scent Cues</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;