"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="container-px pb-28 md:pb-36">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <Reveal>
            <p className="text-cream/70 leading-relaxed mb-10 max-w-md">
              Available 24/7 for private booking inquiries, 5-star hotel outcalls, and VIP companion arrangements in Kolkata.
            </p>
          </Reveal>

          <div className="space-y-6">
            {[
              { icon: MapPin, text: "Park Street & Salt Lake, Kolkata, WB, India" },
              { icon: Phone, text: "+91 98300 00000 (WhatsApp Available)" },
              { icon: Mail, text: "hello@tryst-agency.com" },
            ].map((row, i) => (
              <Reveal key={row.text} delay={0.3 + i * 0.1}>
                <div className="flex items-center gap-4 text-cream/80">
                  <row.icon size={18} className="text-sand" />
                  <span>{row.text}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15}>
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-sand/40 p-10 h-full flex flex-col items-center justify-center text-center"
            >
              <p className="font-display text-3xl mb-3">Thank You</p>
              <p className="text-cream/60">
                Your message has been sent. Our team will be in touch shortly.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-widest2 text-cream/50">
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full bg-transparent border-b border-cream/25 py-3 outline-none focus:border-sand transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest2 text-cream/50">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full bg-transparent border-b border-cream/25 py-3 outline-none focus:border-sand transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest2 text-cream/50">
                  Subject
                </label>
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-cream/25 py-3 outline-none focus:border-sand transition-colors"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest2 text-cream/50">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  className="w-full bg-transparent border-b border-cream/25 py-3 outline-none focus:border-sand transition-colors resize-none"
                />
              </div>
              <button type="submit" className="btn-outline border-sand bg-sand text-ink hover:bg-transparent hover:text-cream">
                Send Message
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
