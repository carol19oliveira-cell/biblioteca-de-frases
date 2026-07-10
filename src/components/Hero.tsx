import { useState, useRef } from "react";
import { Play, Pause, ArrowRight, Music, Volume2, ShieldCheck, Zap, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { IMAGES } from "../constants";

interface HeroProps {
  onOpenCheckout: () => void;
}

export default function Hero({ onOpenCheckout }: HeroProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState<"slap" | "pagode">("pagode");
  const [isSlow, setIsSlow] = useState(false);
  const [progress, setProgress] = useState(0);
  const playInterval = useRef<NodeJS.Timeout | null>(null);

  // Simple synthesized sound or visual play simulation
  const handlePlayToggle = () => {
    if (isPlaying) {
      if (playInterval.current) clearInterval(playInterval.current);
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      setProgress(0);
      
      // Setup Web Audio API synth if available (gives REAL premium interactive audio!)
      try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContext) {
          const ctx = new AudioContext();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          
          osc.type = "sine";
          // Play a bass groove sequence (low frequencies)
          const notes = activeTab === "pagode" 
            ? [55.00, 65.41, 73.42, 82.41, 98.00] // G1, C2, D2, E2, G2
            : [41.20, 82.41, 110.00, 123.47, 164.81]; // E1, E2, A2, B2, E3
          
          const speedFactor = isSlow ? 0.7 : 0.4;
          
          notes.forEach((freq, idx) => {
            const time = ctx.currentTime + idx * speedFactor;
            osc.frequency.setValueAtTime(freq, time);
            gain.gain.setValueAtTime(0.2, time);
            gain.gain.exponentialRampToValueAtTime(0.01, time + speedFactor - 0.05);
          });
          
          osc.connect(gain);
          gain.connect(ctx.destination);
          
          osc.start();
          osc.stop(ctx.currentTime + notes.length * speedFactor);
        }
      } catch (e) {
        console.log("Audio API not supported or user gesture needed");
      }

      const totalSteps = 40;
      let currentStep = 0;
      const intervalDuration = isSlow ? 60 : 35; // speed duration simulation
      
      playInterval.current = setInterval(() => {
        currentStep++;
        setProgress((currentStep / totalSteps) * 100);
        if (currentStep >= totalSteps) {
          if (playInterval.current) clearInterval(playInterval.current);
          setIsPlaying(false);
          setProgress(100);
        }
      }, intervalDuration);
    }
  };

  return (
    <section id="hero-section" className="relative overflow-hidden bg-premium-grid py-12 md:py-20 lg:py-24 border-b border-zinc-900">
      {/* Absolute gradient glows */}
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-gold-600/10 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-bronze-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Navbar Brand / Visual Frame */}
        <div className="flex items-center justify-between mb-10 md:mb-16">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 border border-gold-300/30">
              <Music className="h-5 w-5 text-gold-300" />
            </div>
            <div>
              <span className="font-display font-bold tracking-widest text-sm text-zinc-100 block uppercase">
                BASS LIBRARY
              </span>
              <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase block -mt-1">
                Premium Estúdio
              </span>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/50 px-4 py-1 text-xs text-zinc-400">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>Material 100% Original • Licença Vitalícia</span>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Headline, Copy, CTA */}
          <div className="space-y-6 md:space-y-8 lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/20 bg-gold-400/5 px-3 py-1 text-xs text-gold-300 font-medium">
              <Sparkles className="h-3.5 w-3.5" />
              <span>O Primeiro Acervo de Frases Altamente Sofisticadas</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-100 leading-[1.1] md:leading-none">
              Você toca contrabaixo, mas{" "}
              <span className="relative inline-block text-gold-gradient">
                sente que trava
              </span>{" "}
              na hora de criar frases e improvisos?
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-zinc-400 leading-relaxed font-light">
              Descubra a primeira <strong>Biblioteca de Frases Premium para Contrabaixo</strong>. Saia das escalas repetitivas, abandone os clichês amadores e toque grooves sofisticados com a segurança, o fraseado e a autoridade de um baixista de estúdio profissional.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-cta-btn"
                onClick={onOpenCheckout}
                className="group relative flex items-center justify-center gap-2 rounded-xl bg-gold-gradient px-7 py-4 text-sm font-semibold text-zinc-950 shadow-lg gold-glow hover:opacity-95 transition-all duration-300 cursor-pointer active:scale-98"
              >
                <span>QUERO ACESSAR A BIBLIOTECA</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#what-you-get"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/30 px-6 py-4 text-xs font-medium text-zinc-300 hover:bg-zinc-900 hover:border-zinc-700 transition-all"
              >
                Conhecer o Material
              </a>
            </div>

            {/* Micro badges below CTA */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4 pt-4 border-t border-zinc-900/80">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Zap className="h-4 w-4 text-gold-400 shrink-0" />
                <span>Download Imediato</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Volume2 className="h-4 w-4 text-gold-400 shrink-0" />
                <span>Áudios de Apoio (slow/fast)</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500 col-span-2 sm:col-span-1">
                <ShieldCheck className="h-4 w-4 text-gold-400 shrink-0" />
                <span>Garantia de 7 dias</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Mockup Demo Player */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-2xl border border-zinc-800 bg-zinc-950 p-4 sm:p-5 shadow-2xl gold-glow"
            >
              {/* Decorative premium hardware screws */}
              <div className="absolute top-3 left-3 h-1.5 w-1.5 rounded-full bg-zinc-800 border border-zinc-700" />
              <div className="absolute top-3 right-3 h-1.5 w-1.5 rounded-full bg-zinc-800 border border-zinc-700" />
              <div className="absolute bottom-3 left-3 h-1.5 w-1.5 rounded-full bg-zinc-800 border border-zinc-700" />
              <div className="absolute bottom-3 right-3 h-1.5 w-1.5 rounded-full bg-zinc-800 border border-zinc-700" />

              {/* Simulated Screen / Video Mockup Header */}
              <div className="flex items-center justify-between border-b border-zinc-900 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
                    DEMO PLAYER INTERATIVO
                  </span>
                </div>
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
                </div>
              </div>

              {/* Video Frame / Image Mockup */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-zinc-900 border border-zinc-850">
                <img
                  src={IMAGES.hero}
                  alt="Premium boutique bass close-up"
                  className="h-full w-full object-cover opacity-85 transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visualizer bars overlaid when playing */}
                {isPlaying && (
                  <div className="absolute inset-x-0 bottom-0 flex h-12 items-end justify-center gap-1.5 bg-gradient-to-t from-zinc-950/80 to-transparent px-6 pb-2">
                    {[...Array(14)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: ["4px", `${Math.random() * 24 + 6}px`, "4px"] }}
                        transition={{ duration: 0.5 + Math.random() * 0.3, repeat: Infinity, ease: "easeInOut" }}
                        className="w-1 rounded-t bg-gold-300"
                      />
                    ))}
                  </div>
                )}

                {/* Overlaid Badge */}
                <div className="absolute top-3 left-3 rounded-md bg-zinc-950/90 border border-zinc-800 px-2 py-1 text-[10px] font-medium text-gold-300">
                  {activeTab === "pagode" ? "Frase #17 - Groove Samba-Pagode" : "Frase #42 - Slap Solo Fusion"}
                </div>

                {/* Overlaid Big Play Button */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <button
                    id="demo-play-btn"
                    onClick={handlePlayToggle}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-zinc-950 shadow-xl transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-7 w-7 fill-zinc-950" /> : <Play className="h-7 w-7 fill-zinc-950 ml-1" />}
                  </button>
                </div>
              </div>

              {/* Phrase Controls */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  id="tab-pagode-btn"
                  onClick={() => {
                    setActiveTab("pagode");
                    if (isPlaying && playInterval.current) {
                      clearInterval(playInterval.current);
                      setIsPlaying(false);
                      setProgress(0);
                    }
                  }}
                  className={`rounded-lg border px-3 py-2 text-xs transition-all ${
                    activeTab === "pagode"
                      ? "border-gold-400 bg-gold-400/5 text-gold-300 font-medium"
                      : "border-zinc-900 bg-zinc-950 text-zinc-500 hover:border-zinc-800 hover:text-zinc-400"
                  }`}
                >
                  Frase Samba-Pagode
                </button>
                <button
                  type="button"
                  id="tab-slap-btn"
                  onClick={() => {
                    setActiveTab("slap");
                    if (isPlaying && playInterval.current) {
                      clearInterval(playInterval.current);
                      setIsPlaying(false);
                      setProgress(0);
                    }
                  }}
                  className={`rounded-lg border px-3 py-2 text-xs transition-all ${
                    activeTab === "slap"
                      ? "border-gold-400 bg-gold-400/5 text-gold-300 font-medium"
                      : "border-zinc-900 bg-zinc-950 text-zinc-500 hover:border-zinc-800 hover:text-zinc-400"
                  }`}
                >
                  Frase Slap Solo
                </button>
              </div>

              {/* Speed & Tab Mockup View */}
              <div className="mt-4 rounded-xl border border-zinc-900 bg-zinc-900/30 p-3 sm:p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400 font-mono text-[11px]">DEMO TABLATURA</span>
                  
                  {/* Speed toggle */}
                  <button
                    type="button"
                    id="toggle-speed-btn"
                    onClick={() => {
                      setIsSlow(!isSlow);
                      if (isPlaying && playInterval.current) {
                        clearInterval(playInterval.current);
                        setIsPlaying(false);
                        setProgress(0);
                      }
                    }}
                    className={`rounded px-2.5 py-1 text-[10px] font-mono tracking-wider transition-all uppercase border ${
                      isSlow 
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/30" 
                        : "bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-zinc-300"
                    }`}
                  >
                    {isSlow ? "Áudio Lento (0.7x)" : "Áudio Normal (1.0x)"}
                  </button>
                </div>

                {/* Simulated Tab Drawing */}
                <div className="font-mono text-zinc-500 text-[9px] sm:text-[11px] leading-4 border-l-2 border-zinc-800 pl-3 py-1 bg-zinc-950/40 rounded-lg select-none relative">
                  {isPlaying && (
                    <div 
                      className="absolute top-0 bottom-0 w-0.5 bg-gold-300 transition-all duration-100 shadow-md"
                      style={{ left: `${progress}%` }}
                    />
                  )}
                  {activeTab === "pagode" ? (
                    <>
                      G |------------------7--9-7h9----|<br />
                      D |--------7---7--9-----------9--|<br />
                      A |-----9----9-------------------|<br />
                      E |--7---------------------------|
                    </>
                  ) : (
                    <>
                      G |-------14h16-x-x-12--14-------|<br />
                      D |------------------------12----|<br />
                      A |--7-x-----------------------x-|<br />
                      E |------------------------------|
                    </>
                  )}
                </div>

                <div className="text-[10px] text-zinc-500 flex items-center justify-between">
                  <span>Tom: Em</span>
                  <span>Andamento: {isSlow ? "65 BPM" : "110 BPM"}</span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
