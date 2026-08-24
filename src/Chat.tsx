import { MessageSquare, Send } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  text: string;
  sender: 'bot' | 'user';
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Olá! Seja bem-vinda ao suporte VIP do Mundo dos Achadinhos da Mary. ✨', sender: 'bot' },
    { id: '2', text: 'Para começarmos, por favor, me informe o seu Nome e o seu número de WhatsApp.', sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Rolagem automática para o fim do chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    // Adiciona a mensagem do usuário
    const newUserMsg: Message = { id: Date.now().toString(), text: input, sender: 'user' };
    setMessages(prev => [...prev, newUserMsg]);
    setInput('');

    // Simula a resposta do robô
    if (messages.length === 2) {
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          id: Date.now().toString(), 
          text: 'Perfeito! Já anotei seus dados. Aguarde um instante que uma de nossas administradoras vai chamar você diretamente no WhatsApp informado.', 
          sender: 'bot' 
        }]);
      }, 1000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-[#050005] font-sans text-pink-100 flex flex-col items-center justify-center p-4 selection:bg-pink-600/50 selection:text-white relative overflow-hidden">
      {/* Cyberpunk Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8000801a_1px,transparent_1px),linear-gradient(to_bottom,#8000801a_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full bg-pink-700/10 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md bg-black/60 border border-pink-900/50 rounded-2xl shadow-[0_0_30px_rgba(236,72,153,0.15)] flex flex-col h-[85vh] sm:h-[80vh] relative z-10 backdrop-blur-md overflow-hidden">
        {/* Header */}
        <header className="flex items-center gap-4 bg-pink-950/30 border-b border-pink-900/50 p-4">
          <div className="w-10 h-10 rounded-full bg-black border border-pink-500/50 flex items-center justify-center shadow-[0_0_10px_rgba(236,72,153,0.3)]">
            <MessageSquare className="w-5 h-5 text-pink-400" />
          </div>
          <div>
            <h1 className="font-black text-white tracking-widest uppercase text-sm sm:text-base">Suporte VIP</h1>
            <p className="text-[10px] font-bold text-[#00ff66] uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff66] animate-pulse"></span>
              Online agora
            </p>
          </div>
        </header>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {messages.map(msg => (
            <div 
              key={msg.id}
              className={`max-w-[85%] p-3 rounded-2xl backdrop-blur-sm ${
                msg.sender === 'bot'
                  ? 'bg-pink-900/20 border border-pink-900/40 rounded-tl-sm self-start'
                  : 'bg-fuchsia-900/30 border border-fuchsia-700/50 rounded-tr-sm self-end'
              }`}
            >
              <p className="text-sm text-pink-100 font-medium leading-relaxed">
                {msg.text}
              </p>
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 sm:p-4 bg-black/60 border-t border-pink-900/50">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Digite seu nome e WhatsApp..." 
              className="flex-1 bg-black/80 border border-pink-900/50 rounded-xl px-4 py-3 text-sm text-white placeholder-pink-500/40 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500/50 transition-all"
            />
            <button 
              onClick={handleSend}
              className="bg-gradient-to-r from-pink-600 to-fuchsia-600 hover:from-pink-500 hover:to-fuchsia-500 text-white px-4 sm:px-6 rounded-xl flex items-center justify-center transition-all shadow-[0_0_15px_rgba(236,72,153,0.3)] hover:scale-105 active:scale-95"
            >
              <Send className="w-4 h-4 sm:hidden" />
              <span className="hidden sm:inline font-black uppercase tracking-widest text-[10px]">Enviar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
