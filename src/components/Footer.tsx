import { Music, ShieldCheck, CreditCard } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer-section" className="relative bg-[#050507] py-12 border-t border-zinc-950 text-zinc-500">
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-zinc-900/40">
          
          {/* Brand indicator */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800">
              <Music className="h-4 w-4 text-gold-300" />
            </div>
            <div>
              <span className="font-display font-bold tracking-widest text-xs text-zinc-300 block uppercase">
                BASS LIBRARY
              </span>
              <span className="text-[9px] text-zinc-600 font-mono tracking-widest uppercase block -mt-1">
                © 2026 Todos os direitos reservados.
              </span>
            </div>
          </div>

          {/* Secure details */}
          <div className="flex items-center gap-2 text-xs text-zinc-600 font-mono uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            <span>Transação 100% Criptografada • Compra Segura</span>
          </div>

          {/* Policy Links */}
          <div className="flex gap-4 text-xs">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-zinc-300 transition-colors">
              Políticas de Privacidade
            </a>
            <span className="text-zinc-800">•</span>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-zinc-300 transition-colors">
              Termos de Serviço
            </a>
          </div>

        </div>

        {/* Bottom minimal line and warning */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[10px] text-zinc-600 leading-relaxed text-center sm:text-left">
          <p className="max-w-md">
            Este site não é afiliado ao Facebook, Google ou a qualquer plataforma de mídia social. Todas as informações contidas aqui são de autoria própria e de caráter puramente educacional para músicos.
          </p>
          <div className="flex gap-2 text-zinc-700">
            <span>Pix</span>
            <span>•</span>
            <span>Cartão de Crédito</span>
            <span>•</span>
            <span>Boleto Bancário</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
