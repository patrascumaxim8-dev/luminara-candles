import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <div className="bg-[#111111] pt-32 pb-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <header className="mb-24">
          <span className="text-[#C8A96B] uppercase tracking-[0.5em] text-[10px] font-bold mb-4 block">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl font-serif italic">Contact Us.</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="space-y-12">
            <p className="text-xl text-gray-400 font-light leading-relaxed max-w-md">
              Whether you have a question about our rituals, your order, or just want to share your morning routine, we'd love to hear from you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full border border-[#C8A96B]/30 flex items-center justify-center text-[#C8A96B] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] tracking-widest uppercase text-gray-500 font-bold mb-1">Email</h4>
                  <p className="text-lg">hello@ritualcandles.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full border border-[#C8A96B]/30 flex items-center justify-center text-[#C8A96B] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] tracking-widest uppercase text-gray-500 font-bold mb-1">Phone</h4>
                  <p className="text-lg">+1 (555) 888-0000</p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 rounded-full border border-[#C8A96B]/30 flex items-center justify-center text-[#C8A96B] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-[10px] tracking-widest uppercase text-gray-500 font-bold mb-1">Studio</h4>
                  <p className="text-lg">123 Intentional Way, <br /> San Francisco, CA 94103</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-12 bg-[#1A1A1A] border border-white/5 relative"
          >
            {/* Subtle light effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C8A96B]/5 blur-3xl rounded-full" />
            
            <form 
              method="POST" 
              action="https://chariotai.com/api/forms/submit" 
              encType="multipart/form-data"
              className="space-y-8 relative z-10"
            >
              <input type="hidden" name="_chariot_form_token" value="chf_AMcuQlgFlSTQT9spBr63lUhoDv03bFja" />
              <input type="hidden" name="_chariot_form_name" value="Contact form" />
              <input type="text" name="_chariot_honeypot" autoComplete="off" style={{ display: "none" }} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest uppercase text-gray-500 font-bold">Full Name</label>
                  <input 
                    name="name" 
                    required 
                    type="text" 
                    className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-[#C8A96B] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest uppercase text-gray-500 font-bold">Email Address</label>
                  <input 
                    name="email" 
                    required 
                    type="email" 
                    className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-[#C8A96B] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase text-gray-500 font-bold">Subject</label>
                <select 
                  name="subject"
                  className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-[#C8A96B] transition-colors appearance-none"
                >
                  <option value="General Inquiry" className="bg-[#1A1A1A]">General Inquiry</option>
                  <option value="Order Status" className="bg-[#1A1A1A]">Order Status</option>
                  <option value="Wholesale" className="bg-[#1A1A1A]">Wholesale</option>
                  <option value="Ritual Feedback" className="bg-[#1A1A1A]">Ritual Feedback</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] tracking-widest uppercase text-gray-500 font-bold">Your Message</label>
                <textarea 
                  name="message" 
                  required 
                  rows={4}
                  className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-[#C8A96B] transition-colors resize-none"
                />
              </div>

              <button 
                type="submit" 
                className="w-full h-14 bg-[#C8A96B] text-[#111111] font-bold uppercase tracking-[0.2em] text-xs hover:bg-[#F5F5F5] transition-all duration-300 flex items-center justify-center space-x-3"
              >
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;