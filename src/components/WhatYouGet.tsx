import { Music, FileText, Compass, Layers, Zap, Clock, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function WhatYouGet() {
  const features = [
    {
      id: "feat-1",
      icon: Music,
      title: "Frases Selecionadas de Alto Nível",
      description: "Frases construídas em cima das principais cadências e progressões harmônicas do contrabaixo moderno. Divididas por estilos para caber perfeitamente no seu groove.",
      tag: "⚡ Direto ao Ponto",
      iconColor: "text-gold-300"
    },
    {
      id: "feat-2",
      icon: FileText,
      title: "Tablatura de Alta Resolução",
      description: "Esqueça as dúvidas de posicionamento. As tablaturas detalham as posições precisas e sugerem as melhores digitações para que sua execução soe limpa e fluida.",
      tag: "⚡ Fácil Leitura",
      iconColor: "text-gold-300"
    },
    {
      id: "feat-3",
      icon: Compass,
      title: "Partitura Tradicional Integrada",
      description: "Para os baixistas que desejam aperfeiçoar sua leitura rítmica ou técnica de pauta clássica. O material traz as duas linguagens de forma 100% paralela.",
      tag: "⚡ Interpretação Completa",
      iconColor: "text-gold-300"
    },
    {
      id: "feat-4",
      icon: Layers,
      title: "Aplicações Reais em Músicas",
      description: "Instruções objetivas explicando exatamente sobre qual acorde usar cada frase e em qual tempo do compasso fazer a passagem para não embolar com a bateria.",
      tag: "⚡ Aplicação Prática",
      iconColor: "text-gold-300"
    },
    {
      id: "feat-5",
      icon: Zap,
      title: "Método Organizado e Progressivo",
      description: "Estude do seu jeito. O material é dividido de forma inteligente, do nível básico ao avançado, cobrindo grooves lentos até modulações rápidas de fusion.",
      tag: "⚡ Metodologia Ativa",
      iconColor: "text-gold-300"
    },
    {
      id: "feat-6",
      icon: Clock,
      title: "Acesso Vitalício e Imediato",
      description: "Inscreveu, levou! O link de login é enviado de forma imediata e automática por e-mail após a confirmação. Baixe os PDFs e estude quando quiser.",
      tag: "⚡ Acesso Vitalício",
      iconColor: "text-gold-300"
    }
  ];

  return (
    <section id="what-you-get" className="relative bg-zinc-950 py-16 md:py-24 border-b border-zinc-900">
      {/* Background glow lines */}
      <div className="absolute top-1/2 left-0 h-[500px] w-72 -translate-y-1/2 bg-gold-600/5 blur-3xl rounded-r-full" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto mb-12 md:mb-18">
          <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-gold-400 uppercase block">
            CONTEÚDO COMPLETO • ÁUDIO + TAB + PARTITURA
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
            O que você vai receber no seu acesso
          </h2>
          <div className="h-0.5 w-16 bg-gold-gradient mx-auto mt-4" />
          <p className="text-sm text-zinc-400 mt-4 leading-relaxed font-light">
            Desenvolvido sob medida para baixistas exigentes, este acervo reúne tudo o que você precisa para dominar o braço do instrumento sem perder tempo com teorias massivas.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feat, index) => {
            const IconComponent = feat.icon;
            return (
              <motion.div
                key={feat.id}
                id={`feature-card-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950 p-6 transition-all duration-300 hover:border-zinc-800 hover:bg-zinc-900/20"
              >
                {/* Top golden spotlight glow */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 h-24 w-32 bg-gold-500/5 blur-xl group-hover:bg-gold-500/10 transition-colors" />

                <div className="space-y-4">
                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-850 group-hover:border-gold-300/30 group-hover:bg-zinc-850/50 transition-colors">
                    <IconComponent className={`h-6 w-6 ${feat.iconColor}`} />
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="font-display text-base font-semibold text-zinc-200 group-hover:text-gold-100 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                      {feat.description}
                    </p>
                  </div>
                </div>

                {/* Footer Tag */}
                <div className="mt-5 pt-4 border-t border-zinc-900/60 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono tracking-wider uppercase text-gold-300/80">
                    {feat.tag}
                  </span>
                  <div className="h-1.5 w-1.5 rounded-full bg-zinc-800 group-hover:bg-gold-400 transition-colors" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Content Recap Bar */}
        <div className="mt-12 md:mt-16 rounded-2xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/10 text-gold-300 border border-gold-400/20 shrink-0">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-200">Material de Autoria Própria Protegida</p>
              <p className="text-xs text-zinc-500">Desenvolvido por músicos de estúdio profissionais. Cópia não autorizada proibida.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <span className="text-xs font-mono text-zinc-400 border border-zinc-800 bg-zinc-900/30 px-3 py-1.5 rounded-lg">
              🎯 100+ Frases
            </span>
            <span className="text-xs font-mono text-zinc-400 border border-zinc-800 bg-zinc-900/30 px-3 py-1.5 rounded-lg">
              🎹 Vários Tons
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
