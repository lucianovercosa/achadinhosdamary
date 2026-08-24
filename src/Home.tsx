import { MessageCircle, Send, CheckCircle2, DoorOpen, Lock, MessageSquare } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050005] font-sans text-pink-100 pb-12 relative overflow-hidden selection:bg-pink-600/50 selection:text-white flex flex-col items-center justify-center">
      {/* Cyberpunk Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8000801a_1px,transparent_1px),linear-gradient(to_bottom,#8000801a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>
      
      {/* Neon Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-pink-700/20 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-fuchsia-700/20 blur-[150px] pointer-events-none" />
      
      <div className="relative z-10 w-full">
        {/* Hero Section */}
        <section className="pt-16 pb-12 px-4 max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-8 relative">
            {/* Efeito Neon Externo Pulsante */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 md:w-52 md:h-52 bg-pink-500 rounded-full blur-[35px] opacity-70 animate-pulse pointer-events-none z-0"></div>
            
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full border-[3px] border-pink-300 p-1 flex items-center justify-center shadow-[0_0_50px_rgba(236,72,153,1)] bg-black/50 relative group z-10 hover:scale-105 transition-transform duration-500">
              <div className="w-full h-full rounded-full overflow-hidden relative bg-black">
                {/* Reflexo de luz na imagem */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20"></div>
                <div className="absolute inset-0 bg-pink-500/10 group-hover:bg-transparent transition-colors pointer-events-none z-20"></div>
                <img 
                  src="https://i.postimg.cc/k4BJmshz/Whats-App-Image-2026-08-24-at-13-40-26.jpg" 
                  alt="Mundo dos Achadinhos da Mary" 
                  className="w-full h-full object-cover relative z-10" 
                />
              </div>
            </div>
          </div>
          <h1 className="text-2xl md:text-4xl font-black tracking-tighter mb-6 leading-tight text-white uppercase drop-shadow-[0_0_20px_rgba(236,72,153,0.5)]">
            Qual promoção você <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-fuchsia-600">quer acessar?</span>
          </h1>
          <p className="text-pink-200/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium leading-relaxed tracking-wide">
            Você que gosta de economizar, achou o melhor <span className="text-white font-black drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]">GRUPO VIP</span> do WhatsApp e Telegram
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <span className="inline-flex items-center gap-2 bg-black/60 px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest border border-pink-500/30 backdrop-blur-md text-pink-300 shadow-[0_0_10px_rgba(236,72,153,0.1)]">
              <CheckCircle2 className="w-4 h-4 text-pink-500" /> Acesso Livre
            </span>
            <span className="inline-flex items-center gap-2 bg-black/60 px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest border border-pink-500/30 backdrop-blur-md text-pink-300 shadow-[0_0_10px_rgba(236,72,153,0.1)]">
              <Lock className="w-4 h-4 text-pink-500" /> Links Seguros
            </span>
            <span className="inline-flex items-center gap-2 bg-black/60 px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest border border-pink-500/30 backdrop-blur-md text-pink-300 shadow-[0_0_10px_rgba(236,72,153,0.1)]">
              <DoorOpen className="w-4 h-4 text-pink-500" /> Saída Livre
            </span>
          </div>
          
          {/* Container Principal dos Botões */}
          <div className="flex flex-col items-center justify-center gap-6 mt-8">
            
            {/* Action Buttons Container */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full">
              {/* WhatsApp Button */}
              <a 
                href="#" 
                className="group flex items-center justify-center gap-3 w-full sm:w-auto min-w-[200px] bg-black/50 px-6 py-3.5 rounded-lg border border-[#00ff66]/50 hover:border-[#00ff66] hover:bg-[#00ff66]/10 hover:shadow-[0_0_25px_rgba(0,255,102,0.3)] transition-all duration-300 backdrop-blur-md"
              >
                <MessageCircle className="w-5 h-5 text-[#00ff66]" />
                <span className="text-[#00ff66] font-black text-base tracking-[0.15em] uppercase">WhatsApp</span>
              </a>

              {/* Telegram Button */}
              <a 
                href="#" 
                className="group flex items-center justify-center gap-3 w-full sm:w-auto min-w-[200px] bg-black/50 px-6 py-3.5 rounded-lg border border-[#00aeff]/50 hover:border-[#00aeff] hover:bg-[#00aeff]/10 hover:shadow-[0_0_25px_rgba(0,174,255,0.3)] transition-all duration-300 backdrop-blur-md"
              >
                <Send className="w-5 h-5 text-[#00aeff]" />
                <span className="text-[#00aeff] font-black text-base tracking-[0.15em] uppercase">Telegram</span>
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center pt-16 pb-4">
          <p className="text-[9px] text-pink-800 font-black uppercase tracking-[0.3em]">© {new Date().getFullYear()} MUNDO DOS ACHADINHOS DA MARY</p>
        </footer>
      </div>
    </div>
  );
}
