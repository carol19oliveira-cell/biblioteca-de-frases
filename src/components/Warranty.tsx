import { ShieldCheck, Award, HelpCircle, Check, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { IMAGES } from "../constants";

export default function Warranty() {
  return (
    <section id="warranty-section" className="relative overflow-hidden bg-premium-grid py-16 md:py-24 border-b border-zinc-900">
      
      {/* Absolute ambient glow */}
      <div className="absolute top-1/2 left-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 bg-gold-600/5 blur-3xl rounded-full" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 relative z-10">
        
        {/* Core Double Column Card */}
        <div className="relative rounded-3xl border border-zinc-900 bg-zinc-950/60 backdrop-blur-md p-6 sm:p-10 md:p-12 overflow-hidden shadow-2xl">
          
          {/* Subtle background studio visual blurred in corners */}
          <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay">
            <img 
              src={IMAGES.studio} 
              alt="Studio ambient" 
              className="h-full w-full object-cover blur-sm"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="grid gap-10 md:grid-cols-12 md:items-center relative z-10">
            
            {/* Left Column: Majestic Circular Gold Seal */}
            <div className="md:col-span-4 flex justify-center">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", duration: 0.8 }}
                className="relative flex h-48 w-48 items-center justify-center rounded-full border-4 border-gold-400/30 bg-zinc-950 p-2 shadow-2xl"
              >
                {/* Dotted inner ring */}
                <div className="absolute inset-2 rounded-full border-2 border-dashed border-gold-300/20" />
                
                {/* Radial golden glow back */}
                <div className="absolute inset-4 rounded-full bg-gold-400/5 blur-md" />
                
                <div className="text-center space-y-1.5 relative z-10">
                  <Award className="h-10 w-10 text-gold-300 mx-auto" />
                  <div className="space-y-0.5">
                    <span className="block font-display text-3xl font-black text-gold-gradient tracking-tight leading-none">
                      7 DIAS
                    </span>
                    <span className="block text-[10px] font-mono tracking-widest text-zinc-400 uppercase font-bold">
                      DE GARANTIA
                    </span>
                  </div>
                  <span className="block text-[9px] text-emerald-400 font-mono uppercase font-semibold">
                    100% Protegido
                  </span>
                </div>

                {/* Sparkling mini icon */}
                <Sparkles className="absolute top-4 right-4 h-5 w-5 text-gold-300/60 animate-pulse" />
              </motion.div>
            </div>

            {/* Right Column: Copywriting */}
            <div className="md:col-span-8 space-y-5 text-left">
              <span className="text-[10px] font-mono font-bold tracking-widest text-gold-400 uppercase block">
                COMPRA TOTALMENTE LIVRE DE RISCO
              </span>
              
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
                Sua satisfação incondicional ou seu dinheiro de volta
              </h2>
              
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
                O nosso compromisso é com a sua evolução no contrabaixo. Por isso, você tem uma <strong>Garantia de Satisfação Incondicional de 7 Dias</strong>. 
              </p>

              <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed font-light">
                Acesse a biblioteca, assista aos vídeos, ouça os áudios, baixe as tablaturas e toque as frases no seu baixo. Se dentro de uma semana você achar que o material não destravou sua criatividade ou não vale o valor investido, basta nos enviar um e-mail ou WhatsApp. Devolveremos 100% do seu dinheiro, na hora, sem perguntas e sem qualquer ressentimento. Continuamos amigos!
              </p>

              {/* Verified badge */}
              <div className="flex items-center gap-2 pt-2 text-xs text-zinc-400">
                <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
                <span className="font-mono text-zinc-500 text-[10px] sm:text-[11px] uppercase tracking-wide">
                  Garantido por Lei • Processamento Seguro Internacional
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
