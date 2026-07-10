import { CheckCircle2, Star, Compass, Music, Flame, Lock, Zap } from "lucide-react";
import { motion } from "motion/react";
import { IMAGES } from "../constants";

export default function WhyChoose() {
  const benefits = [
    {
      id: "ben-1",
      icon: Flame,
      title: "Explosão de Criatividade",
      description: "Esqueça aquela sensação de tocar sempre as mesmas notas. Saia da zona de conforto das escalas básicas e incorpore passagens cromáticas refinadas."
    },
    {
      id: "ben-2",
      icon: Music,
      title: "Arsenal de Repertório Pronto",
      description: "Tenha debaixo dos dedos frases consagradas para usar em ensaios, gravações e shows. Nunca mais fique sem ideias quando o vocalista pedir uma convenção."
    },
    {
      id: "ben-3",
      icon: Zap,
      title: "Grooves que Prendem Atenção",
      description: "Aprenda a conectar os acordes de forma elegante, criando conduções e linhas de baixo fluidas, rítmicas e com o balanço perfeito de estúdio."
    },
    {
      id: "ben-4",
      icon: Compass,
      title: "Improvisação Fluida e Natural",
      description: "Entenda a lógica de tensão e resolução. Saiba exatamente como iniciar uma frase melódica e repousar na tônica do próximo acorde com bom gosto extremo."
    },
    {
      id: "ben-5",
      icon: Lock,
      title: "Segurança Total no Palco",
      description: "Toque sem hesitar. Dominando as formas e dedilhados corretos, você ganha precisão milimétrica nas cordas e toca com a firmeza que a banda precisa."
    }
  ];

  return (
    <section id="why-choose" className="relative overflow-hidden bg-premium-grid py-16 md:py-24 border-b border-zinc-900">
      {/* Absolute glow highlights */}
      <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-gold-600/5 blur-3xl" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Side: Premium Image Layout */}
          <div className="lg:col-span-5 relative order-last lg:order-first">
            
            {/* Visual Frame wrapper */}
            <div className="relative rounded-2xl border border-zinc-800 bg-zinc-950 p-3 shadow-2xl gold-glow">
              <div className="overflow-hidden rounded-xl aspect-[3/4] relative">
                <img
                  src={IMAGES.hands}
                  alt="Musician hands playing bass"
                  className="h-full w-full object-cover opacity-90 transition-transform duration-750 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Overlay Shimmer */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                
                {/* Floating Micro Testimonial or Stat card */}
                <div className="absolute bottom-5 left-5 right-5 bg-zinc-950/90 border border-zinc-800 rounded-xl p-4 backdrop-blur-md">
                  <div className="flex items-center gap-1 mb-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 text-gold-300 fill-gold-300" />
                    ))}
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed italic">
                    "O jeito que o material mostra a digitação salvou meus grooves de domingo na igreja!"
                  </p>
                  <p className="text-[10px] text-zinc-500 font-mono mt-2 uppercase tracking-wider">
                    — André de Carvalho • Aluno Biblioteca
                  </p>
                </div>
              </div>
            </div>

            {/* Behind-the-frame accent lines */}
            <div className="absolute -top-6 -left-6 h-24 w-24 border-t-2 border-l-2 border-gold-400/20 rounded-tl-2xl hidden md:block" />
            <div className="absolute -bottom-6 -right-6 h-24 w-24 border-b-2 border-r-2 border-gold-400/20 rounded-br-2xl hidden md:block" />
          </div>

          {/* Right Side: Benefits Copy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-gold-400 uppercase block">
                EVOLUÇÃO MUSICAL GARANTIDA
              </span>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
                Como este material vai mudar a sua forma de tocar baixo
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 font-light leading-relaxed">
                Nós sintetizamos o fraseado dos maiores baixistas do mundo (como Jaco Pastorius, Marcus Miller, Arthur Maia e Luizão Maia) em uma biblioteca prática e didática para acelerar sua jornada.
              </p>
            </div>

            {/* Benefits Stack */}
            <div className="space-y-4">
              {benefits.map((ben, index) => {
                const IconComponent = ben.icon;
                return (
                  <motion.div
                    key={ben.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    className="flex gap-4 p-4 rounded-xl border border-zinc-900 bg-zinc-950/40 hover:border-zinc-800 transition-all group"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-850 shrink-0 text-gold-300 group-hover:border-gold-400/30 transition-all">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-sm font-semibold text-zinc-200 group-hover:text-gold-100 transition-colors">
                        {ben.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                        {ben.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
