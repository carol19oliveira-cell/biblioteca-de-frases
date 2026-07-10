import { useState, FormEvent } from "react";
import { X, ShieldCheck, CheckCircle2, CreditCard, QrCode, Barcode, ArrowRight, Music, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  price: string;
}

export default function CheckoutModal({ isOpen, onClose, price }: CheckoutModalProps) {
  const [step, setStep] = useState<"form" | "success">("form");
  const [payMethod, setPayMethod] = useState<"pix" | "card" | "boleto">("pix");
  
  // Form States
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  
  // Card States
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVV, setCardCVV] = useState("");
  
  // Errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!fullName.trim()) tempErrors.fullName = "Nome completo é obrigatório";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) tempErrors.email = "E-mail válido é obrigatório";
    if (!whatsapp.trim()) tempErrors.whatsapp = "WhatsApp é obrigatório";
    
    if (payMethod === "card") {
      if (!cardNumber.trim() || cardNumber.length < 12) tempErrors.cardNumber = "Número do cartão inválido";
      if (!cardName.trim()) tempErrors.cardName = "Nome impresso é obrigatório";
      if (!cardExpiry.trim() || !cardExpiry.includes("/")) tempErrors.cardExpiry = "Validade inválida (MM/AA)";
      if (!cardCVV.trim() || cardCVV.length < 3) tempErrors.cardCVV = "CVV inválido";
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setStep("success");
    }
  };

  const handleClose = () => {
    setStep("form");
    setFullName("");
    setEmail("");
    setWhatsapp("");
    setCardNumber("");
    setCardName("");
    setCardExpiry("");
    setCardCVV("");
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            id="checkout-modal-container"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl z-10"
          >
            {/* Top golden accent line */}
            <div className="h-1.5 w-full bg-gold-gradient" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-900 p-5">
              <div className="flex items-center gap-2">
                <Music className="h-5 w-5 text-gold-300" />
                <span className="font-display font-semibold tracking-wide text-zinc-200">
                  {step === "form" ? "Inscrição Segura" : "Inscrição Confirmada"}
                </span>
              </div>
              <button
                id="close-checkout-modal"
                onClick={handleClose}
                className="rounded-lg p-1 text-zinc-500 hover:bg-zinc-900 hover:text-zinc-200 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {step === "form" ? (
              <form onSubmit={handleSubmit} className="p-6">
                <div className="grid gap-6 md:grid-cols-12">
                  
                  {/* Left Column: Form Info */}
                  <div className="space-y-4 md:col-span-7">
                    <h3 className="font-display text-base font-medium text-zinc-300 border-b border-zinc-900 pb-2">
                      1. Seus Dados de Acesso
                    </h3>
                    
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">NOME COMPLETO</label>
                      <input
                        type="text"
                        placeholder="Ex: Jaco Pastorius"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className={`w-full rounded-lg border bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all ${
                          errors.fullName ? "border-red-500 focus:border-red-500" : "border-zinc-800 focus:border-gold-300"
                        }`}
                      />
                      {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">SEU MELHOR E-MAIL</label>
                        <input
                          type="email"
                          placeholder="jaco@bass.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={`w-full rounded-lg border bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all ${
                            errors.email ? "border-red-500 focus:border-red-500" : "border-zinc-800 focus:border-gold-300"
                          }`}
                        />
                        {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-zinc-400 mb-1.5">WHATSAPP COM DDD</label>
                        <input
                          type="text"
                          placeholder="(11) 99999-9999"
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          className={`w-full rounded-lg border bg-zinc-900 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all ${
                            errors.whatsapp ? "border-red-500 focus:border-red-500" : "border-zinc-800 focus:border-gold-300"
                          }`}
                        />
                        {errors.whatsapp && <p className="text-xs text-red-400 mt-1">{errors.whatsapp}</p>}
                      </div>
                    </div>

                    <h3 className="font-display text-base font-medium text-zinc-300 border-b border-zinc-900 pb-2 pt-2">
                      2. Forma de Pagamento
                    </h3>

                    {/* Method Selector Tabs */}
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setPayMethod("pix")}
                        className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-xs transition-all gap-1 ${
                          payMethod === "pix"
                            ? "border-gold-400 bg-gold-400/5 text-gold-300 font-medium"
                            : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        <QrCode className="h-4.5 w-4.5" />
                        <span>PIX</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPayMethod("card")}
                        className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-xs transition-all gap-1 ${
                          payMethod === "card"
                            ? "border-gold-400 bg-gold-400/5 text-gold-300 font-medium"
                            : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        <CreditCard className="h-4.5 w-4.5" />
                        <span>Cartão</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPayMethod("boleto")}
                        className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-xs transition-all gap-1 ${
                          payMethod === "boleto"
                            ? "border-gold-400 bg-gold-400/5 text-gold-300 font-medium"
                            : "border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700"
                        }`}
                      >
                        <Barcode className="h-4.5 w-4.5" />
                        <span>Boleto</span>
                      </button>
                    </div>

                    {/* Method Fields */}
                    <div className="rounded-xl border border-zinc-900 bg-zinc-950/60 p-4 min-h-[140px] flex flex-col justify-center">
                      {payMethod === "pix" && (
                        <div className="text-center space-y-1.5 py-2">
                          <p className="text-sm font-medium text-zinc-300 flex items-center justify-center gap-1.5">
                            <QrCode className="h-4 w-4 text-emerald-400" /> Pix de Liberação Imediata
                          </p>
                          <p className="text-xs text-zinc-400">
                            Ao finalizar, geraremos um código Pix Copia e Cola. O acesso à biblioteca será liberado no seu e-mail em até 1 minuto.
                          </p>
                        </div>
                      )}

                      {payMethod === "boleto" && (
                        <div className="text-center space-y-1.5 py-2">
                          <p className="text-sm font-medium text-zinc-300 flex items-center justify-center gap-1.5">
                            <Barcode className="h-4 w-4 text-amber-400" /> Boleto Bancário
                          </p>
                          <p className="text-xs text-zinc-400">
                            Compensação em até 48 horas úteis. O boleto pode ser pago em qualquer banco ou aplicativo de pagamentos.
                          </p>
                        </div>
                      )}

                      {payMethod === "card" && (
                        <div className="space-y-3">
                          <div>
                            <input
                              type="text"
                              placeholder="0000 0000 0000 0000"
                              value={cardNumber}
                              onChange={(e) => setCardNumber(e.target.value)}
                              className={`w-full rounded-lg border bg-zinc-900 px-3 py-2 text-xs text-zinc-100 placeholder-zinc-600 outline-none transition-all ${
                                errors.cardNumber ? "border-red-500" : "border-zinc-800 focus:border-gold-300"
                              }`}
                            />
                            {errors.cardNumber && <p className="text-xs text-red-400 mt-1">{errors.cardNumber}</p>}
                          </div>
                          <div>
                            <input
                              type="text"
                              placeholder="Nome impresso no Cartão"
                              value={cardName}
                              onChange={(e) => setCardName(e.target.value)}
                              className={`w-full rounded-lg border bg-zinc-900 px-3 py-2 text-xs text-zinc-100 placeholder-zinc-600 outline-none transition-all ${
                                errors.cardName ? "border-red-500" : "border-zinc-800 focus:border-gold-300"
                              }`}
                            />
                            {errors.cardName && <p className="text-xs text-red-400 mt-1">{errors.cardName}</p>}
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <input
                                type="text"
                                placeholder="MM/AA"
                                value={cardExpiry}
                                onChange={(e) => setCardExpiry(e.target.value)}
                                className={`w-full rounded-lg border bg-zinc-900 px-3 py-2 text-xs text-zinc-100 placeholder-zinc-600 outline-none transition-all ${
                                  errors.cardExpiry ? "border-red-500" : "border-zinc-800 focus:border-gold-300"
                                }`}
                              />
                              {errors.cardExpiry && <p className="text-xs text-red-400 mt-1">{errors.cardExpiry}</p>}
                            </div>
                            <div>
                              <input
                                type="password"
                                placeholder="CVV"
                                value={cardCVV}
                                onChange={(e) => setCardCVV(e.target.value)}
                                className={`w-full rounded-lg border bg-zinc-900 px-3 py-2 text-xs text-zinc-100 placeholder-zinc-600 outline-none transition-all ${
                                  errors.cardCVV ? "border-red-500" : "border-zinc-800 focus:border-gold-300"
                                }`}
                              />
                              {errors.cardCVV && <p className="text-xs text-red-400 mt-1">{errors.cardCVV}</p>}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Resume & Guarantee */}
                  <div className="space-y-4 md:col-span-5 bg-zinc-900/30 p-5 rounded-xl border border-zinc-900 h-fit flex flex-col justify-between">
                    <div>
                      <h4 className="font-display text-sm font-medium text-zinc-300 border-b border-zinc-900 pb-2 mb-3">
                        Resumo do Pedido
                      </h4>
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Biblioteca de Frases (Vitalício)</span>
                          <span className="text-zinc-300">R$ 79,00</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Bônus: Guia de Estudos</span>
                          <span className="text-emerald-400">Grátis</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Bônus: Backing Tracks</span>
                          <span className="text-emerald-400">Grátis</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-zinc-400">Bônus: Suporte VIP</span>
                          <span className="text-emerald-400">Grátis</span>
                        </div>
                        <div className="border-t border-zinc-900 pt-2.5 mt-2 flex justify-between items-baseline">
                          <span className="text-sm text-zinc-200 font-medium">Total:</span>
                          <span className="text-xl font-display font-bold text-gold-300">{price}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-zinc-900 mt-4 space-y-3">
                      <div className="flex items-start gap-2.5 text-[11px] text-zinc-400 leading-relaxed">
                        <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-zinc-300">Ambiente 100% Seguro</p>
                          <p className="text-zinc-500">Seus dados de pagamento estão protegidos por criptografia de nível bancário.</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-2.5 text-[11px] text-zinc-400 leading-relaxed">
                        <CheckCircle2 className="h-5 w-5 text-gold-300 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-zinc-300">Garantia de 7 Dias</p>
                          <p className="text-zinc-500">Se não gostar, devolvemos 100% do seu dinheiro, direto e sem complicação.</p>
                        </div>
                      </div>
                    </div>

                    {/* Submit Button inside sidebar for mobile fluidity, or main below */}
                    <button
                      type="submit"
                      id="submit-payment-btn"
                      className="w-full mt-4 flex items-center justify-center gap-2 rounded-xl bg-gold-gradient py-3 text-sm font-semibold text-zinc-950 transition-transform active:scale-95 cursor-pointer hover:opacity-90"
                    >
                      <span>CONCLUIR INSCRIÇÃO</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  
                </div>
              </form>
            ) : (
              // Success Screen
              <div className="p-8 text-center space-y-6">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  <CheckCircle2 className="h-10 w-10 animate-bounce" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-zinc-100">
                    Seja muito bem-vindo, Baixista!
                  </h3>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                    Parabéns por dar esse passo profissional. O seu cadastro de e-mail <strong className="text-gold-300">{email}</strong> já foi liberado no nosso sistema.
                  </p>
                </div>

                {payMethod === "pix" && (
                  <div className="bg-zinc-900/60 p-4 rounded-xl border border-zinc-800 max-w-sm mx-auto space-y-3">
                    <p className="text-xs font-semibold text-zinc-300 uppercase tracking-widest">Código Pix Gerado</p>
                    <div className="h-40 w-40 bg-white p-2 rounded-lg mx-auto flex items-center justify-center">
                      <QrCode className="h-36 w-36 text-zinc-950" />
                    </div>
                    <div className="bg-zinc-950 p-2 text-xs font-mono text-zinc-400 rounded border border-zinc-800 break-all select-all">
                      00020101021226830014br.gov.bcb.pix2561api.itau/pix/v2/cobv/37000x291848
                    </div>
                    <button
                      type="button"
                      onClick={() => alert("Código Copiado!")}
                      className="text-xs text-gold-300 hover:underline font-medium"
                    >
                      Copiar Código Pix Copia e Cola
                    </button>
                  </div>
                )}

                {payMethod === "boleto" && (
                  <div className="bg-zinc-900/60 p-4 rounded-xl border border-zinc-800 max-w-sm mx-auto space-y-3">
                    <p className="text-xs font-semibold text-zinc-300 uppercase tracking-widest">Boleto Prontinho</p>
                    <Barcode className="h-16 w-full text-zinc-300" />
                    <p className="text-xs text-zinc-400">O PDF do boleto foi encaminhado para o seu e-mail.</p>
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); alert("Baixando boleto simulado..."); }}
                      className="inline-block rounded-lg border border-zinc-800 px-4 py-1.5 text-xs text-zinc-300 hover:bg-zinc-800 transition-all"
                    >
                      Imprimir Boleto Bancário
                    </a>
                  </div>
                )}

                <div className="pt-4 border-t border-zinc-900 max-w-lg mx-auto text-xs text-zinc-500 space-y-2">
                  <p className="flex items-center justify-center gap-1">
                    <HelpCircle className="h-3.5 w-3.5 text-zinc-500" />
                    <span>Nota sobre o botão de checkout:</span>
                  </p>
                  <p>
                    Em seu ambiente de produção, este modal será substituído pelo link direto da sua plataforma de pagamentos preferida (como Hotmart, Kiwify, Eduzz, CartPanda ou Stripe).
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-6 py-2.5 text-sm font-medium text-zinc-300 transition-all cursor-pointer"
                  >
                    Voltar para a Página
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
