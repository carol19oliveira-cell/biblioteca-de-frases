import { useState } from "react";
import { ChevronLeft, ChevronRight, Check, Eye, AppWindow, Network, FileCode2, Sparkles, Sliders } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CAROUSEL_DATA } from "../constants";

export default function DemoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? CAROUSEL_DATA.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === CAROUSEL_DATA.length - 1 ? 0 : prev + 1));
  };

  // Icon mapping for top tabs
  const tabIcons = [
    AppWindow, // members
    Sliders, // organization
    FileCode2, // phrases
    Network, // content
    Sparkles // updates
  ];

  return (
    <section id="demo-carousel-section" className="relative bg-zinc-950 py-16 md:py-24 border-b border-zinc-900 overflow-hidden">
      {/* Behind-the-scene glows */}
      <div className="absolute top-1/4 left-1/4 h-80 w-80 bg-gold-600/5 blur-3xl rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 h-80 w-80 bg-bronze-500/5 blur-3xl rounded-full" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center space-y-2.5 max-w-2xl mx-auto mb-10 md:mb-16">
          <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-gold-400 uppercase block">
            CONHEÇA POR DENTRO DO MATERIAL
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
            Dê uma espiada na nossa plataforma de estudos
          </h2>
          <div className="h-0.5 w-16 bg-gold-gradient mx-auto mt-4" />
          <p className="text-sm text-zinc-400 mt-4 leading-relaxed font-light">
            Desenvolvemos um ambiente de estudos sofisticado e intuitivo, feito para poupar seu tempo e focar exclusivamente no seu contrabaixo.
          </p>
        </div>

        {/* Dynamic Desktop Top Navigation Tabs */}
        <div className="hidden md:flex justify-center border-b border-zinc-900 mb-8 max-w-3xl mx-auto">
          {CAROUSEL_DATA.map((item, idx) => {
            const TabIcon = tabIcons[idx];
            return (
              <button
                key={item.id}
                type="button"
                id={`carousel-tab-${idx}`}
                onClick={() => setCurrentIndex(idx)}
                className={`flex items-center gap-2 px-5 py-3 text-xs tracking-wider transition-all border-b-2 font-mono uppercase cursor-pointer ${
                  currentIndex === idx
                    ? "border-gold-400 text-gold-300 font-semibold"
                    : "border-transparent text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <TabIcon className="h-4 w-4 shrink-0" />
                <span>{item.title.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Carousel Visual Area */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          
          {/* Main Slide Screen (Lefthand/Center Column) */}
          <div className="lg:col-span-7 relative">
            <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl aspect-[16/10] gold-glow flex items-center justify-center">
              
              {/* Image Transition View */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                  className="h-full w-full relative"
                >
                  <img
                    src={CAROUSEL_DATA[currentIndex].image}
                    alt={CAROUSEL_DATA[currentIndex].title}
                    className="h-full w-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle dark frame overlay representing a UI container */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/10 to-transparent" />
                  
                  {/* Floating Mockup Browser Header */}
                  <div className="absolute top-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-zinc-400 bg-zinc-950/80 border border-zinc-850 px-3 py-1.5 rounded-md backdrop-blur-sm">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span>estudio-bass.com/membros</span>
                    </span>
                    <span className="text-zinc-600 hidden sm:inline">Conexão Segura SSL</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Arrows */}
              <button
                type="button"
                id="carousel-prev-arrow"
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950/80 border border-zinc-850 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-950 transition-all cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              
              <button
                type="button"
                id="carousel-next-arrow"
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-950/80 border border-zinc-850 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-950 transition-all cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Descriptive Information Panel (Righthand Column) */}
          <div className="lg:col-span-5 space-y-4 md:space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest font-semibold flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" /> Módulo 0{currentIndex + 1} de Demonstração
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-100">
                {CAROUSEL_DATA[currentIndex].title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed font-light">
                {CAROUSEL_DATA[currentIndex].description}
              </p>
            </div>

            {/* Checklist highlights related to current slide */}
            <div className="space-y-2.5 pt-4 border-t border-zinc-900">
              <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                <div className="h-4 w-4 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <Check className="h-2.5 w-2.5" />
                </div>
                <span>Interface adaptada para celulares, estude em qualquer lugar</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-zinc-300">
                <div className="h-4 w-4 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <Check className="h-2.5 w-2.5" />
                </div>
                <span>Material em PDF de altíssima definição para impressão</span>
              </div>
            </div>

            {/* Slide bullet indicators for mobile */}
            <div className="flex justify-start gap-1.5 pt-4">
              {CAROUSEL_DATA.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  id={`carousel-dot-${idx}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx ? "w-6 bg-gold-400" : "w-2 bg-zinc-800"
                  }`}
                />
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
