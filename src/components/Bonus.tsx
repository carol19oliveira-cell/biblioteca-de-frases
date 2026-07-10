import { CalendarDays, Music, MessageCircle, Gift, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { BONUS_DATA } from "../constants";

interface BonusProps {
  onOpenCheckout: () => void;
}

export default function Bonus({ onOpenCheckout }: BonusProps) {
  // Map string icon names to Lucide icon components
  const iconMap: Record<string, any> = {
    CalendarDays: CalendarDays,
    Music: Music,
    MessageCircle: MessageCircle
  };

  return (
    <section id="bonus-section" className="relative bg-zinc-950 py-16 md:py-24 border-b border-zinc-900">
      {/* Background glow circle */}
      <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-gold-600/5 blur-3xl rounded-full" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto mb-12 md:mb-18">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/10 text-gold-300 border border-gold-400/20 mb-3">
            <Gift className="h-6 w-6" />
          </div>
          <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-gold-400 uppercase block">
            SUPER PACOTE DE BÔNUS EXCLUSIVOS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
            Fazendo sua inscrição hoje, você leva R$ 205 em Bônus de Graça
          </h2>
          <div className="h-0.5 w-16 bg-gold-gradient mx-auto mt-4" />
          <p className="text-sm text-zinc-400 mt-4 leading-relaxed font-light">
            Não queremos que você apenas compre um material. Queremos garantir que você tenha todo o suporte, cronograma e acompanhamento necessários para dominar cada frase.
          </p>
        </div>

        {/* Bonus Cards Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {BONUS_DATA.map((bonus, index) => {
            const IconComponent = iconMap[bonus.iconName] || Gift;
            return (
              <motion.div
                key={bonus.id}
                id={`bonus-card-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950 p-6 md:p-8 transition-all duration-300 hover:border-zinc-800 hover:bg-zinc-900/20 shadow-xl"
              >
                {/* Visual badge */}
                <div className="absolute top-4 right-4 rounded-full bg-gold-400/10 border border-gold-400/20 px-2.5 py-0.5 text-[10px] font-mono tracking-wider uppercase text-gold-300">
                  {bonus.badge}
                </div>

                <div className="space-y-5">
                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-850 group-hover:border-gold-300/30 transition-all text-gold-300">
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Title and descriptions */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono font-semibold text-zinc-500 uppercase tracking-widest block">
                      BÔNUS 0{index + 1}
                    </span>
                    <h3 className="font-display text-base md:text-lg font-bold text-zinc-200 group-hover:text-gold-100 transition-colors">
                      {bonus.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                      {bonus.description}
                    </p>
                  </div>
                </div>

                {/* Pricing / Value indicator */}
                <div className="mt-8 pt-5 border-t border-zinc-900/60 flex items-baseline justify-between">
                  <div>
                    <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider line-through">
                      Valor Original: {bonus.value}
                    </p>
                    <p className="text-sm font-semibold text-emerald-400 font-mono">
                      GRÁTIS NO COMBO
                    </p>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-md shadow-emerald-500/50" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner inside Bonus */}
        <div className="mt-16 text-center">
          <button
            id="bonus-cta-btn"
            onClick={onOpenCheckout}
            className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 px-8 py-4 text-xs font-semibold tracking-wider text-gold-300 hover:text-gold-200 transition-all cursor-pointer active:scale-95"
          >
            <span>QUERO TODOS OS BÔNUS GRATUITOS AGORA</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

      </div>
    </section>
  );
}
