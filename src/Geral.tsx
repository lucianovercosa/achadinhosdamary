import { ChevronDown, ArrowLeft, MessageCircle, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

const offers = [
  { img: 'https://grupo.promodamarilia.com.br/assets/offers/fone-bluetooth.jpg', store: 'Amazon', title: 'Fone de Ouvido Bluetooth', oldPrice: 'R$99,90', newPrice: 'R$59,90', note: 'achadinho recente', discount: '-40%' },
  { img: 'https://grupo.promodamarilia.com.br/assets/offers/smart-tv-32.jpg', store: 'Magalu', title: 'Smart TV 32 pol. Philco Roku', oldPrice: 'R$1.299,00', newPrice: 'R$799,00', note: 'oferta do grupo', discount: '-38%' },
  { img: 'https://grupo.promodamarilia.com.br/assets/offers/tenis-casual.jpg', store: 'Netshoes', title: 'Tênis Casual Unissex', oldPrice: 'R$229,90', newPrice: 'R$159,90', note: 'oferta do grupo', discount: '-30%' },
  { img: 'https://grupo.promodamarilia.com.br/assets/offers/frigideira-antiaderente.jpg', store: 'Camicado', title: 'Frigideira Antiaderente 28cm', oldPrice: 'R$99,90', newPrice: 'R$69,90', note: 'confirmado por lá', discount: '-30%' },
];

const faqs = [
  {
    q: 'É grátis mesmo?',
    a: 'Sim. 100% gratuito. Você entra, recebe as promoções e sai quando quiser.'
  },
  {
    q: 'Como vocês ganham dinheiro?',
    a: 'Quando alguém compra por um link que compartilhamos, a loja repassa uma pequena comissão. Isso mantém o grupo no ar.'
  },
  {
    q: 'As promoções são confiáveis?',
    a: 'Sim. Só compartilhamos ofertas de lojas oficiais, com links testados.'
  },
  {
    q: 'Vou receber spam?',
    a: 'Não. Só administradores postam promoções de verdade.'
  }
];

export default function Geral() {
  return (
    <div className="min-h-screen bg-[#050005] font-sans text-pink-100 pb-12 relative overflow-hidden selection:bg-pink-600/50 selection:text-white">
      {/* Cyberpunk Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8000801a_1px,transparent_1px),linear-gradient(to_bottom,#8000801a_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>
      
      {/* Neon Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-pink-700/20 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-fuchsia-700/20 blur-[150px] pointer-events-none" />
      
      <div className="relative z-10">
        {/* Top Navigation */}
        <header className="px-6 py-6 flex items-center justify-between max-w-3xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-3 text-pink-500 font-black text-[10px] hover:text-pink-300 transition-colors uppercase tracking-[0.2em] group">
            <div className="w-8 h-8 rounded-sm bg-black border border-pink-900 flex items-center justify-center group-hover:border-pink-400 group-hover:shadow-[0_0_15px_rgba(236,72,153,0.4)] transition-all">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            </div>
            Voltar
          </Link>
          <div className="bg-pink-500/10 text-pink-400 border border-pink-500/30 px-4 py-1.5 rounded-sm text-[9px] font-black uppercase tracking-[0.3em] shadow-[0_0_15px_rgba(236,72,153,0.15)] backdrop-blur-md">
            Grupo VIP • Ativo
          </div>
        </header>

        {/* Hero Section */}
        <section className="px-4 max-w-3xl mx-auto text-center mb-16 pt-4">
          <div className="bg-black/60 border border-pink-500/30 rounded-xl p-8 sm:p-12 shadow-[0_0_40px_rgba(236,72,153,0.15)] relative overflow-hidden backdrop-blur-md">
            
            {/* Inner Decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/10 blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-fuchsia-500/10 blur-3xl pointer-events-none"></div>
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-pink-600 via-fuchsia-400 to-pink-600"></div>

            <div className="relative z-10 flex flex-col items-center">
              
              <div className="w-20 h-20 bg-black rounded-lg border border-pink-500 p-3 mb-8 flex items-center justify-center shadow-[0_0_20px_rgba(236,72,153,0.3)] relative group">
                <div className="absolute inset-0 bg-pink-500/20 group-hover:bg-pink-500/40 transition-colors pointer-events-none"></div>
                <img src="https://i.postimg.cc/k4BJmshz/Whats-App-Image-2026-08-24-at-13-40-26.jpg" alt="Geral" className="w-12 h-12 object-cover rounded-full drop-shadow-[0_0_10px_rgba(255,255,255,0.6)] relative z-10" />
              </div>

              <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-5 leading-tight text-white uppercase drop-shadow-[0_0_15px_rgba(236,72,153,0.4)]">
                Cupons e <br className="sm:hidden" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-fuchsia-500">Achadinhos</span>
              </h1>
              <p className="text-pink-200/70 text-lg md:text-xl max-w-xl mx-auto mb-10 font-medium leading-relaxed tracking-wide">
                Ofertas, bugs de preço com <strong className="text-pink-400">descontos reais</strong> — streaming direto para o seu terminal.
              </p>

              <div className="flex flex-col sm:flex-row w-full max-w-md gap-4 mx-auto">
                <a href="#" className="flex-1 bg-black hover:bg-[#1eb956]/10 border border-[#25D366]/40 hover:border-[#25D366] text-[#25D366] py-4 px-6 rounded-sm flex items-center justify-center gap-3 font-black uppercase tracking-[0.2em] transition-all shadow-[0_0_15px_rgba(37,211,102,0.1)] hover:shadow-[0_0_25px_rgba(37,211,102,0.4)] relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#25D366] scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
                  <MessageCircle className="w-5 h-5" /> WhatsApp
                </a>
                <a href="#" className="flex-1 bg-black hover:bg-[#0088cc]/10 border border-[#0088cc]/40 hover:border-[#0088cc] text-[#0088cc] py-4 px-6 rounded-sm flex items-center justify-center gap-3 font-black uppercase tracking-[0.2em] transition-all shadow-[0_0_15px_rgba(0,136,204,0.1)] hover:shadow-[0_0_25px_rgba(0,136,204,0.4)] relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#0088cc] scale-y-0 group-hover:scale-y-100 transition-transform origin-top"></div>
                  <Send className="w-5 h-5" /> Telegram
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="max-w-3xl mx-auto px-4 sm:px-6">
          
          {/* Offers Section */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-6 px-2">
              <h2 className="text-xs font-black text-pink-500 uppercase tracking-[0.2em] flex items-center gap-3 drop-shadow-[0_0_5px_rgba(236,72,153,0.5)]">
                Data Stream: Ofertas
              </h2>
              <span className="text-pink-400 text-[9px] font-black uppercase tracking-[0.3em] bg-pink-500/10 px-3 py-1.5 rounded-sm border border-pink-500/30 flex items-center gap-2 shadow-[0_0_10px_rgba(236,72,153,0.2)]">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-ping"></span> Live
              </span>
            </div>
            <div className="flex overflow-x-auto gap-5 pb-6 pt-2 px-2 -mx-2 snap-x hide-scrollbar" style={{ scrollbarWidth: 'none' }}>
              {offers.map((offer, idx) => (
                <div key={idx} className="snap-start flex-shrink-0 w-64 bg-black/60 rounded-lg p-3 border border-pink-900 flex flex-col relative group hover:border-pink-500 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all duration-300 backdrop-blur-md">
                  <div className="absolute top-4 left-4 bg-pink-600 text-white text-[10px] font-black px-2.5 py-1 rounded-sm z-10 shadow-[0_0_15px_rgba(219,39,119,0.8)] tracking-[0.2em] border border-pink-400">
                    {offer.discount}
                  </div>
                  <div className="bg-black rounded-md h-44 flex items-center justify-center mb-5 overflow-hidden relative border border-pink-900 group-hover:border-pink-500/50 transition-colors">
                    <img src={offer.img} alt={offer.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100 mix-blend-screen" />
                    <div className="absolute inset-0 bg-pink-500/10 mix-blend-overlay pointer-events-none"></div>
                  </div>
                  <div className="px-1 pb-1 flex-1 flex flex-col">
                    <p className="text-[9px] text-pink-500 font-black uppercase tracking-[0.2em] mb-2">{offer.store}</p>
                    <h3 className="font-black text-sm text-white leading-snug mb-4 line-clamp-2 uppercase tracking-wide">{offer.title}</h3>
                    <div className="mt-auto">
                      <div className="flex items-baseline gap-2 mb-3">
                        <p className="text-pink-400 font-black text-2xl leading-none tracking-tighter drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]">{offer.newPrice}</p>
                        <p className="text-pink-900 text-xs line-through font-bold">{offer.oldPrice}</p>
                      </div>
                      <div className="bg-pink-950/50 border border-pink-900 text-pink-300 text-[9px] font-black py-2.5 px-3 rounded-sm uppercase tracking-[0.2em] text-center shadow-[inset_0_0_10px_rgba(236,72,153,0.1)]">
                        {offer.note}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 bg-black/60 rounded-xl p-6 sm:p-8 border border-pink-500/30 backdrop-blur-md shadow-[0_0_30px_rgba(236,72,153,0.15)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-pink-600 via-fuchsia-400 to-pink-600"></div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black text-white uppercase tracking-[0.2em] drop-shadow-[0_0_10px_rgba(236,72,153,0.5)]">Data.FAQ</h2>
              <p className="text-pink-400 text-xs mt-2 font-bold uppercase tracking-widest">Informações do Sistema</p>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <details key={idx} className="group bg-black border border-pink-900/50 p-4 rounded-lg transition-all hover:border-pink-500/50 hover:bg-pink-950/30">
                  <summary className="flex items-center justify-between cursor-pointer list-none font-bold text-pink-100 group-open:text-pink-400 transition-colors uppercase tracking-wider text-sm">
                    {faq.q}
                    <span className="transition-transform duration-300 group-open:rotate-180 bg-pink-950/50 p-1.5 rounded-sm border border-pink-900 group-open:border-pink-500 group-open:shadow-[0_0_10px_rgba(236,72,153,0.4)]">
                      <ChevronDown className="w-4 h-4 text-pink-600 group-open:text-pink-400" />
                    </span>
                  </summary>
                  <div className="mt-4 pt-4 border-t border-pink-900/50">
                    <p className="text-pink-200/60 text-sm leading-relaxed tracking-wide font-medium">
                      {faq.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          {/* Footer */}
          <footer className="text-center pt-8 pb-4 border-t border-pink-900/50">
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-4 mb-8 text-[10px] font-black text-pink-700 uppercase tracking-[0.2em]">
              <Link to="/" className="hover:text-pink-400 hover:drop-shadow-[0_0_5px_rgba(236,72,153,0.8)] transition-all">Início</Link>
            </nav>
            <p className="text-[9px] text-pink-800 font-black uppercase tracking-[0.3em]">© {new Date().getFullYear()} MUNDO DOS ACHADINHOS DA MARY</p>
          </footer>

        </main>
      </div>
    </div>
  );
}
