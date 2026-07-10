import { useState, useEffect } from "react";
import { Check, ShieldAlert, Zap, Timer, HelpCircle, Lock, Award, CornerDownRight } from "lucide-react";
import { motion } from "motion/react";

interface OfferSectionProps {
  onOpenCheckout: () => void;
  price: string;
}

export default function OfferSection({ onOpenCheckout, price }: OfferSectionProps) {
  // 15 Minutes Timer State (15 * 60 = 900 seconds)
  const [timeLeft, setTimeLeft] = useState(900);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const includedItems = [
    "Biblioteca de Frases para Contrabaixo (100+ Frases em todos os tons)",
    "Tablaturas Completas de Alta Resolução (PDF para download)",
    "Partituras Tradicionais Completas em pauta paralela",
    "Áudios de Demonstração em Estúdio (Normal + Lento)",
    "BÔNUS 1: Guia de Estudos Práticos do Baixista (Cronograma de 30 dias)",
    "BÔNUS 2: Exercícios & Backing Tracks de Apoio em vários andamentos",
    "BÔNUS 3: Suporte VIP Direto no WhatsApp por 1 ano completo",
    "Acesso Imediato e Vitalício sem mensalidades ou cobranças ocultas"
  ];

  return (
    <section id="offer-section" className="relative bg-premium-grid py-20 md:py-28 border-b border-zinc-900 overflow-hidden">
      {/* Decorative gradient radial elements */}
      <div className="absolute top-0 right-0 h-[400px] w-[400px] bg-gold-400/5 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] bg-bronze-500/5 blur-3xl rounded-full" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 relative z-10">
        
        {/* Urgent Timer Alert Badge */}
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: [0.95, 1, 0.95] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-flex items-center gap-2.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-xs sm:text-sm text-amber-300 font-medium tracking-wide shadow-lg"
          >
            <Timer className="h-4.5 w-4.5 text-amber-400 animate-spin-slow shrink-0" />
            <span>OFERTA TEMPORÁRIA: Expira em <strong className="font-mono text-zinc-100 font-bold">{formatTime(timeLeft)}</strong></span>
          </motion.div>
        </div>

        {/* Core Pricing Card Frame */}
        <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 p-6 sm:p-10 md:p-12 shadow-2xl gold-glow-strong text-center">
          
          {/* Top aesthetic label */}
          <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-gold-400 uppercase block mb-4">
            GARANTA SEU ACESSO HOJE COM 53% DE DESCONTO
          </span>

          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-zinc-100">
            Biblioteca de Frases Premium
          </h2>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1 uppercase tracking-widest font-mono">
            O Pacote Definitivo Para Contrabaixo
          </p>

          <div className="h-px w-full bg-zinc-900 my-8" />

          {/* Value comparison */}
          <div className="space-y-3">
            <p className="text-sm text-zinc-500 line-through tracking-wider">
              De R$ 79,00 por apenas
            </p>
            
            <div className="flex flex-col items-center justify-center">
              <span className="text-[10px] sm:text-xs font-mono text-zinc-400 font-semibold tracking-wider">
                OU APENAS 4X DE R$ 9,83
              </span>
              <span className="font-display text-5xl sm:text-6xl font-black text-gold-gradient tracking-tight mt-1">
                {price}
              </span>
              <span className="text-[10px] font-mono text-emerald-400 font-semibold tracking-widest mt-1.5 flex items-center gap-1 uppercase">
                <Lock className="h-3.5 w-3.5 shrink-0" /> PAGAMENTO ÚNICO • SEM MENSALIDADE
              </span>
            </div>
          </div>

          {/* CTA Big button */}
          <div className="mt-8 max-w-md mx-auto">
            <button
              id="offer-checkout-btn"
              onClick={onOpenCheckout}
              className="group w-full relative flex items-center justify-center gap-3.5 rounded-2xl bg-gold-gradient py-4.5 sm:py-5 px-6 text-sm sm:text-base font-bold text-zinc-950 shadow-2xl gold-glow transition-transform hover:scale-101 active:scale-98 cursor-pointer hover:opacity-95"
            >
              <span>QUERO DESTRAVAR MINHAS FRASES AGORA</span>
              <CornerDownRight className="h-5 w-5 text-zinc-950 transition-transform group-hover:translate-x-1" />
            </button>
            <p className="text-[10px] sm:text-xs text-zinc-500 mt-3 flex items-center justify-center gap-1.5 leading-relaxed">
              <Lock className="h-3.5 w-3.5 text-zinc-500" /> Acesso imediato via e-mail • Checkout 100% criptografado e seguro
            </p>
          </div>

          <div className="h-px w-full bg-zinc-900 my-8" />

          {/* Included Bullet Points Checklist */}
          <div className="text-left space-y-3.5 max-w-xl mx-auto">
            <p className="text-xs font-bold text-zinc-400 font-mono tracking-widest uppercase mb-2">
              CONTEÚDO DO COMBO INCLUSO:
            </p>
            {includedItems.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-400/10 text-gold-300 border border-gold-400/20 shrink-0 mt-0.5">
                  <Check className="h-3 w-3" />
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Security badges row below card */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 text-center max-w-3xl mx-auto">
          <div className="p-3 rounded-xl border border-zinc-900 bg-zinc-950/40 space-y-1">
            <Award className="h-5 w-5 text-gold-400 mx-auto" />
            <p className="text-[10px] font-bold uppercase text-zinc-300">Garantia Incondicional</p>
            <p className="text-[9px] text-zinc-500">7 Dias de Teste Livre</p>
          </div>
          <div className="p-3 rounded-xl border border-zinc-900 bg-zinc-950/40 space-y-1">
            <Lock className="h-5 w-5 text-gold-400 mx-auto" />
            <p className="text-[10px] font-bold uppercase text-zinc-300">Checkout Criptografado</p>
            <p className="text-[9px] text-zinc-500">SSL de Alta Segurança</p>
          </div>
          <div className="p-3 rounded-xl border border-zinc-900 bg-zinc-950/40 space-y-1">
            <Zap className="h-5 w-5 text-gold-400 mx-auto" />
            <p className="text-[10px] font-bold uppercase text-zinc-300">Envio Automático</p>
            <p className="text-[9px] text-zinc-500">Acesso via E-mail na Hora</p>
          </div>
          <div className="p-3 rounded-xl border border-zinc-900 bg-zinc-950/40 space-y-1">
            <ShieldAlert className="h-5 w-5 text-gold-400 mx-auto" />
            <p className="text-[10px] font-bold uppercase text-zinc-300">Suporte Dedicado</p>
            <p className="text-[9px] text-zinc-500">WhatsApp de Segunda a Sexta</p>
          </div>
        </div>

      </div>
    </section>
  );
}
