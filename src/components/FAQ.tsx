import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQ_DATA } from "../constants";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq-section" className="relative bg-zinc-950 py-16 md:py-24 border-b border-zinc-900">
      
      {/* Background radial glows */}
      <div className="absolute top-1/2 right-0 h-96 w-96 -translate-y-1/2 bg-gold-600/5 blur-3xl rounded-l-full" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto mb-12 md:mb-18">
          <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-gold-400 uppercase block">
            PRINCIPAIS QUESTIONAMENTOS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
            Dúvidas Frequentes
          </h2>
          <div className="h-0.5 w-16 bg-gold-gradient mx-auto mt-4" />
          <p className="text-sm text-zinc-400 mt-4 leading-relaxed font-light">
            Tem alguma dúvida sobre a Biblioteca de Frases para Contrabaixo? Encontre a resposta rápida aqui.
          </p>
        </div>

        {/* Accordion Stack */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {FAQ_DATA.map((faq, index) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-item-${index}`}
                className="rounded-xl border border-zinc-900 bg-zinc-950/40 overflow-hidden transition-all duration-300 hover:border-zinc-850"
              >
                {/* Accordion Trigger */}
                <button
                  type="button"
                  id={`faq-trigger-${index}`}
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left text-zinc-200 hover:text-zinc-100 font-medium transition-all gap-4 cursor-pointer select-none"
                >
                  <span className="font-display text-sm sm:text-base tracking-wide">
                    {faq.question}
                  </span>
                  <div className={`flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-850 text-zinc-400 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180 text-gold-300 border-gold-400/20" : ""
                  }`}>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Accordion Content with Expand Transition */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-400 leading-relaxed font-light border-t border-zinc-900/60">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Extra support advice */}
        <div className="mt-12 text-center text-xs text-zinc-500">
          <p className="flex items-center justify-center gap-1.5">
            <HelpCircle className="h-4 w-4 text-zinc-600" />
            <span>Ainda tem dúvidas? Fale conosco direto pelo e-mail ou WhatsApp suporte.</span>
          </p>
        </div>

      </div>
    </section>
  );
}
