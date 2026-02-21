
import React, { useState, useEffect, useRef } from 'react';
import { User, ChatMessage, ChatThread } from '../types';

interface RealTimeDMsProps {
  currentUser: User;
  threads: ChatThread[];
}

const RealTimeDMs: React.FC<RealTimeDMsProps> = ({ currentUser, threads }) => {
  const [selectedThread, setSelectedThread] = useState<ChatThread | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleOpenThread = (thread: ChatThread) => {
    setSelectedThread(thread);
    // Mock initial messages for the thread
    setMessages([
      { id: 'm1', sender: 'other', text: 'E aí, tudo bem?', timestamp: new Date(Date.now() - 3600000) },
      { id: 'm2', sender: 'user', text: 'Tudo ótimo e você?', timestamp: new Date(Date.now() - 3500000) },
    ]);
  };

  const handleSendMessage = () => {
    if (!input.trim() || !selectedThread) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Simulate "Real-Time" response
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const replies = [
          'Show de bola!',
          'Com certeza 🚀',
          'Depois me conta mais sobre isso.',
          'Haha verdade!',
          'Vou dar uma olhada e te aviso.'
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          sender: 'other',
          text: randomReply,
          timestamp: new Date()
        }]);
      }, 1500);
    }, 1000);
  };

  if (selectedThread) {
    return (
      <div className="flex flex-col h-full bg-white animate-in slide-in-from-right duration-300">
        <header className="px-4 py-3 border-b border-gray-100 flex items-center space-x-3">
          <button onClick={() => setSelectedThread(null)} className="p-1">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <img src={selectedThread.user.avatar} className="w-8 h-8 rounded-full" alt="avatar" />
          <div className="flex-1">
            <h3 className="font-bold text-sm leading-tight">{selectedThread.user.username}</h3>
            <p className="text-[10px] text-green-500 font-medium">Online agora</p>
          </div>
          <div className="flex space-x-4">
            <button><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg></button>
            <button><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg></button>
          </div>
        </header>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 no-scrollbar">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] p-3 rounded-2xl text-sm ${
                msg.sender === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none shadow-sm'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white px-3 py-2 rounded-2xl rounded-bl-none shadow-sm flex space-x-1">
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce [animation-delay:-.5s]"></div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-white border-t border-gray-100 flex items-center space-x-3">
          <button className="text-gray-400"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></button>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Enviar mensagem..."
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none"
          />
          {input.trim() && (
            <button onClick={handleSendMessage} className="text-indigo-600 font-bold text-sm">Enviar</button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <header className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
        <h2 className="font-bold text-xl">{currentUser.username}</h2>
        <button><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button>
      </header>

      <div className="overflow-y-auto flex-1 no-scrollbar">
        <div className="p-4 flex space-x-4 overflow-x-auto no-scrollbar border-b border-gray-50">
           {threads.map(t => (
             <div key={t.id} className="flex flex-col items-center flex-shrink-0 space-y-1">
               <img src={t.user.avatar} className="w-14 h-14 rounded-full border-2 border-green-500 p-0.5" alt="" />
               <span className="text-[10px] text-gray-500">{t.user.username}</span>
             </div>
           ))}
        </div>

        <div className="divide-y divide-gray-50">
          {threads.map(thread => (
            <button 
              key={thread.id} 
              onClick={() => handleOpenThread(thread)}
              className="w-full flex items-center p-4 hover:bg-gray-50 transition text-left"
            >
              <img src={thread.user.avatar} className="w-14 h-14 rounded-full mr-3" alt="" />
              <div className="flex-1 overflow-hidden">
                <h4 className="font-bold text-sm">{thread.user.username}</h4>
                <p className={`text-xs truncate ${thread.unreadCount > 0 ? 'text-black font-semibold' : 'text-gray-400'}`}>
                  {thread.lastMessage}
                </p>
              </div>
              <div className="ml-3 flex flex-col items-end">
                <span className="text-[10px] text-gray-400">{thread.timestamp}</span>
                {thread.unreadCount > 0 && (
                  <span className="w-5 h-5 bg-indigo-600 text-white text-[10px] rounded-full flex items-center justify-center mt-1">
                    {thread.unreadCount}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RealTimeDMs;
