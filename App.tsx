
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Stories from './components/Stories';
import PostCard from './components/PostCard';
import BottomNav from './components/BottomNav';
import ChatPanel from './components/ChatPanel';
import Login from './components/Login';
import EditProfile from './components/EditProfile';
import RealTimeDMs from './components/RealTimeDMs';
import { Post, Story, User, ChatThread } from './types';

const INITIAL_REGISTERED_USERS: User[] = [
  {
    id: 'admin',
    username: 'admin',
    password: '123',
    avatar: 'https://picsum.photos/id/64/150/150',
    bio: 'Sou o administrador do Facepercy! 🚀'
  }
];

const MOCK_STORIES: Story[] = [
  { id: '1', user: { id: 'u1', username: 'joaosilva', avatar: 'https://picsum.photos/id/10/150/150' }, hasUnread: true },
  { id: '2', user: { id: 'u2', username: 'viajante', avatar: 'https://picsum.photos/id/20/150/150' }, hasUnread: true },
  { id: '3', user: { id: 'u3', username: 'arte_viva', avatar: 'https://picsum.photos/id/30/150/150' }, hasUnread: false },
  { id: '4', user: { id: 'u4', username: 'tech_guru', avatar: 'https://picsum.photos/id/40/150/150' }, hasUnread: true },
  { id: '5', user: { id: 'u5', username: 'cozinha_facil', avatar: 'https://picsum.photos/id/50/150/150' }, hasUnread: false },
];

const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    user: { id: 'u6', username: 'natureza_viva', avatar: 'https://picsum.photos/id/11/150/150', isFollowing: false },
    imageUrl: 'https://picsum.photos/id/12/800/800',
    caption: 'A esperança é como uma âncora para a alma.',
    likes: 124,
    timeAgo: '2h',
    commentsCount: 12
  },
  {
    id: 'p2',
    user: { id: 'u7', username: 'urbano', avatar: 'https://picsum.photos/id/13/150/150', isFollowing: true },
    imageUrl: 'https://picsum.photos/id/14/800/800',
    caption: 'Luzes da cidade.',
    likes: 89,
    timeAgo: '5h',
    commentsCount: 5
  }
];

const MOCK_THREADS: ChatThread[] = [
  { id: 't1', user: { id: 'u1', username: 'joaosilva', avatar: 'https://picsum.photos/id/10/150/150' }, lastMessage: 'Bora marcar aquele café?', timestamp: '10:45', unreadCount: 2 },
  { id: 't2', user: { id: 'u2', username: 'viajante', avatar: 'https://picsum.photos/id/20/150/150' }, lastMessage: 'As fotos da viagem ficaram ótimas!', timestamp: 'Ontem', unreadCount: 0 },
];

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('facepercy_users');
    return saved ? JSON.parse(saved) : INITIAL_REGISTERED_USERS;
  });
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_REGISTERED_USERS[0]);
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [activeTab, setActiveTab] = useState<'home' | 'chat' | 'profile'>('home');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [swStatus, setSwStatus] = useState<'checking' | 'active' | 'inactive'>('checking');

  useEffect(() => {
    localStorage.setItem('facepercy_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    const checkSW = async () => {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        // Verifica se o service worker é o do Facepercy comparando o nome do cache se possível ou apenas a existência
        setSwStatus(reg ? 'active' : 'inactive');
      } else {
        setSwStatus('inactive');
      }
    };
    checkSW();

    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      console.log('Facepercy: Aplicativo detectado com sucesso!');
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
  };

  const handleRegister = (newUser: User) => {
    setRegisteredUsers(prev => [...prev, newUser]);
  };

  const handleFollowToggle = (userId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.user.id === userId) {
        return { ...p, user: { ...p.user, isFollowing: !p.user.isFollowing } };
      }
      return p;
    }));
  };

  const handleUpdateProfile = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    setRegisteredUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const installApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        console.log('Facepercy instalado!');
        setDeferredPrompt(null);
      }
    } else {
      setShowInstallGuide(true);
    }
  };

  const forceReset = () => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(registrations => {
        for (let registration of registrations) {
          registration.unregister();
        }
        // Limpa caches específicos para garantir que não usemos o do Google AI Studio
        caches.keys().then(names => {
          for (let name of names) caches.delete(name);
        });
        window.location.reload();
      });
    } else {
      window.location.reload();
    }
  };

  if (!isLoggedIn) {
    return (
      <Login 
        onLogin={handleLogin} 
        registeredUsers={registeredUsers} 
        onRegister={handleRegister} 
      />
    );
  }

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-xl flex flex-col relative overflow-hidden border-x border-gray-100">
      {activeTab === 'home' && <Header />}

      <main className="flex-1 overflow-y-auto pb-16 no-scrollbar">
        {activeTab === 'home' && (
          <>
            <Stories stories={MOCK_STORIES} />
            <div className="divide-y divide-gray-100">
              {posts.map(post => (
                <PostCard key={post.id} post={post} onFollowToggle={handleFollowToggle} />
              ))}
            </div>
          </>
        )}

        {activeTab === 'chat' && (
          <RealTimeDMs currentUser={currentUser} threads={MOCK_THREADS} />
        )}

        {activeTab === 'profile' && (
          <div className="pt-4 px-4 animate-in fade-in duration-300">
             {/* Banner de Instalação Reforçado */}
             <div className="mb-6 p-4 bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-2xl flex items-center justify-between shadow-xl border border-indigo-400">
                <div className="flex items-center space-x-3 text-white">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase">Instalar Facepercy</h4>
                    <p className="text-[10px] opacity-80">Separar do navegador</p>
                  </div>
                </div>
                <button 
                  onClick={installApp}
                  className="bg-white text-indigo-600 px-4 py-2 rounded-lg text-[10px] font-black uppercase hover:scale-105 transition active:scale-95 shadow-md"
                >
                  {deferredPrompt ? 'Instalar' : 'Como instalar'}
                </button>
             </div>

             <div className="flex items-center justify-between mb-6">
                <div className="p-1 rounded-full bg-gradient-to-tr from-yellow-400 to-indigo-600">
                  <img src={currentUser.avatar} className="w-20 h-20 rounded-full border-2 border-white object-cover" alt="Profile" />
                </div>
                <div className="flex space-x-8 mr-4 text-center">
                  <div><p className="font-bold text-lg">24</p><p className="text-[10px] text-gray-500 uppercase">Posts</p></div>
                  <div><p className="font-bold text-lg">842</p><p className="text-[10px] text-gray-500 uppercase">Seguidores</p></div>
                  <div><p className="font-bold text-lg">156</p><p className="text-[10px] text-gray-500 uppercase">Seguindo</p></div>
                </div>
             </div>
             <div className="mb-6">
                <h1 className="text-sm font-bold">@{currentUser.username}</h1>
                <p className="text-gray-600 text-sm">{currentUser.bio}</p>
             </div>
             <div className="flex space-x-2 mb-8">
               <button onClick={() => setIsEditingProfile(true)} className="flex-1 bg-gray-100 py-2 rounded-lg text-xs font-bold">Editar Perfil</button>
               <button onClick={() => setIsLoggedIn(false)} className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg text-xs font-bold">Sair</button>
             </div>
             <div className="grid grid-cols-3 gap-0.5">
                {[...Array(12)].map((_, i) => (
                  <img key={i} src={`https://picsum.photos/id/${150+i}/300/300`} className="aspect-square object-cover" />
                ))}
             </div>
          </div>
        )}
      </main>

      {/* GUIA DE INSTALAÇÃO AVANÇADO - FOCO EM FACEPERCY */}
      {showInstallGuide && (
        <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-end justify-center animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-t-[40px] p-8 pb-12 animate-in slide-in-from-bottom duration-500 shadow-2xl">
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
            
            <div className="flex items-center space-x-3 mb-6">
               <img src="https://api.dicebear.com/7.x/avataaars/png?seed=Facepercy&backgroundColor=6366f1" className="w-12 h-12 rounded-xl shadow-lg" alt="App Logo" />
               <div>
                 <h3 className="text-xl font-black text-gray-900 uppercase italic tracking-tighter">Instalar Facepercy</h3>
                 <p className="text-[10px] text-indigo-600 font-bold uppercase">Identidade Verificada</p>
               </div>
            </div>

            <div className="bg-amber-50 rounded-2xl p-4 mb-6 border border-amber-100">
              <p className="text-[11px] text-amber-800 leading-tight">
                <strong>Atenção:</strong> Se o navegador oferecer para instalar "Google AI Studio", <strong>não aceite</strong>. Clique no botão de reset abaixo e tente novamente para que ele reconheça o <strong>Facepercy</strong>.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center shrink-0 font-black text-xs">1</div>
                <div>
                  <h4 className="font-bold text-xs text-gray-800 uppercase italic">Chrome (Android)</h4>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Clique nos 3 pontinhos e procure por <span className="font-bold text-indigo-600 italic">"Adicionar à tela inicial"</span>. Certifique-se que o nome que aparece é <span className="font-bold">Facepercy</span>.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <div className="w-8 h-8 bg-purple-600 text-white rounded-lg flex items-center justify-center shrink-0 font-black text-xs">2</div>
                <div>
                  <h4 className="font-bold text-xs text-gray-800 uppercase italic">Safari (iPhone)</h4>
                  <p className="text-[11px] text-gray-500 mt-1">
                    Toque em <span className="font-bold">Compartilhar</span> e depois em <span className="font-bold text-purple-600 italic">"Adicionar à Tela de Início"</span>.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col space-y-3">
              <button 
                onClick={forceReset}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition active:scale-95 shadow-lg shadow-indigo-100"
              >
                Limpar Cache e Corrigir
              </button>
              <button 
                onClick={() => setShowInstallGuide(false)}
                className="w-full bg-gray-100 text-gray-500 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest active:scale-95 transition"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'home' && !isChatOpen && (
        <button 
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-24 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center animate-bounce-slow z-40"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </button>
      )}

      {isChatOpen && <ChatPanel onClose={() => setIsChatOpen(false)} />}
      {isEditingProfile && (
        <EditProfile user={currentUser} onClose={() => setIsEditingProfile(false)} onSave={handleUpdateProfile} />
      )}

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} userAvatar={currentUser.avatar} />
      
      <style>{`
        @keyframes bounce-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        .animate-bounce-slow { animation: bounce-slow 3s infinite ease-in-out; }
      `}</style>
    </div>
  );
};

export default App;
