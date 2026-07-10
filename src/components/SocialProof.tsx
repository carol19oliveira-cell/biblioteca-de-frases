import { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BUYER_NAMES, BRAZILIAN_CITIES } from "../constants";

export default function SocialProof() {
  const [visible, setVisible] = useState(false);
  const [buyer, setBuyer] = useState({ name: "", city: "", time: "" });

  useEffect(() => {
    // Initial delay before showing the first notification
    const initialTimeout = setTimeout(() => {
      triggerNotification();
    }, 4000);

    const interval = setInterval(() => {
      triggerNotification();
    }, 16000); // Trigger every 16 seconds (visible for 5s, hidden for 11s)

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  const triggerNotification = () => {
    const randomName = BUYER_NAMES[Math.floor(Math.random() * BUYER_NAMES.length)];
    const randomCity = BRAZILIAN_CITIES[Math.floor(Math.random() * BRAZILIAN_CITIES.length)];
    const randomTime = Math.floor(Math.random() * 12) + 1; // 1 to 12 minutes ago

    setBuyer({
      name: randomName,
      city: randomCity,
      time: `${randomTime} min`
    });

    setVisible(true);

    // Hide after 5 seconds
    setTimeout(() => {
      setVisible(false);
    }, 5000);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="social-proof-toast"
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-4 left-4 z-50 flex items-center gap-3 bg-zinc-950/95 border border-zinc-800 rounded-xl p-3 shadow-2xl max-w-sm backdrop-blur-md text-xs sm:text-sm md:left-6 md:bottom-6"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="flex flex-col pr-1">
            <span className="font-medium text-zinc-200">
              {buyer.name} <span className="text-zinc-500 font-normal">de {buyer.city}</span>
            </span>
            <span className="text-zinc-400 mt-0.5">
              Acabou de adquirir a <strong className="text-gold-300 font-medium">Biblioteca de Frases</strong>
            </span>
            <span className="text-[10px] text-zinc-500 font-mono mt-1 flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Compra aprovada há {buyer.time}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
