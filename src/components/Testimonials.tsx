import { Star, MessageSquareQuote, Quote } from "lucide-react";
import { motion } from "motion/react";
import { TESTIMONIALS_DATA } from "../constants";

export default function Testimonials() {
  return (
    <section id="testimonials-section" className="relative bg-zinc-950 py-16 md:py-24 border-b border-zinc-900">
      {/* Absolute glow highlights */}
      <div className="absolute top-0 right-1/4 h-80 w-80 bg-gold-600/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-1/4 h-80 w-80 bg-bronze-500/5 blur-3xl rounded-full" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto mb-12 md:mb-18">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/10 text-gold-300 border border-gold-400/20 mb-3">
            <MessageSquareQuote className="h-6 w-6" />
          </div>
          <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-gold-400 uppercase block">
            DEPOIMENTOS DE ALUNOS REAIS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
            Quem já estuda com a biblioteca recomenda
          </h2>
          <div className="h-0.5 w-16 bg-gold-gradient mx-auto mt-4" />
          <p className="text-sm text-zinc-400 mt-4 leading-relaxed font-light">
            Veja como contrabaixistas de diversos níveis estão aplicando as frases em suas igrejas, bandas, estúdios ou gravações diárias.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {TESTIMONIALS_DATA.map((test, index) => (
            <motion.div
              key={test.id}
              id={`testimony-card-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl border border-zinc-900 bg-zinc-950 p-6 md:p-8 hover:border-zinc-800 hover:bg-zinc-900/20 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              {/* Backing decorative big quote icon */}
              <Quote className="absolute right-6 top-6 h-10 w-10 text-zinc-900 opacity-20 pointer-events-none group-hover:scale-110 transition-transform" />

              <div className="space-y-4">
                {/* Topic Badge */}
                <div className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/10 border border-gold-400/20 px-3 py-0.5 text-[10px] font-mono uppercase text-gold-300 font-semibold">
                  {test.topic}
                </div>

                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 text-gold-300 fill-gold-300" />
                  ))}
                </div>

                {/* Body Text */}
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light italic">
                  "{test.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 pt-5 border-t border-zinc-900/60 flex items-center gap-3">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="h-10 w-10 rounded-full object-cover border border-zinc-800"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-zinc-200">{test.name}</h4>
                  <p className="text-[10px] sm:text-xs text-zinc-500 font-mono">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
