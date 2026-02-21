
import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  registeredUsers: User[];
  onRegister: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, registeredUsers, onRegister }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const trimmedUsername = username.trim().toLowerCase();
    
    if (!trimmedUsername || !password) {
      setError('Por favor, preencha todos os campos.');
      return;
    }

    setLoading(true);

    // Pequeno delay para simular processamento e melhorar UX
    setTimeout(() => {
      const user = registeredUsers.find(
        (u) => u.username.toLowerCase() === trimmedUsername && u.password === password
      );

      if (user) {
        onLogin(user);
      } else {
        setError('Usuário ou senha incorretos. Acesso negado.');
      }
      setLoading(false);
    }, 800);
  };

  const validateRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedUsername = username.trim();
    
    if (!trimmedUsername || !password) {
      setError('Escolha um nome de usuário e uma senha.');
      return;
    }

    if (trimmedUsername.length < 3) {
      setError('O nome de usuário deve ter pelo menos 3 caracteres.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const userExists = registeredUsers.some(
        (u) => u.username.toLowerCase() === trimmedUsername.toLowerCase()
      );

      if (userExists) {
        setError('Este nome de usuário já está em uso.');
        setLoading(false);
        return;
      }

      const newUser: User = {
        id: `user_${Date.now()}`,
        username: trimmedUsername,
        password: password,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${trimmedUsername}`,
        bio: bio || 'Explorando o Facepercy! ✨',
        isFollowing: false
      };

      onRegister(newUser);
      onLogin(newUser);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white p-8 animate-in fade-in duration-700">
      <div className="w-full max-w-xs flex flex-col items-center">
        <h1 className="logo-font text-5xl text-indigo-600 mb-10 select-none tracking-tight">facepercy</h1>
        
        <div className="w-full bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-indigo-100/50">
          <h2 className="text-xl font-black text-center mb-8 text-gray-800 uppercase tracking-tighter">
            {isSignUp ? 'Criar Conta' : 'Entrar'}
          </h2>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-bold rounded-r-lg animate-in slide-in-from-top-2 duration-300 flex items-start">
              <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={isSignUp ? validateRegister : validateLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Usuário</label>
              <input
                type="text"
                placeholder="Ex: joaosilva"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition font-medium"
                disabled={loading}
              />
            </div>

            {isSignUp && (
              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Sobre você</label>
                <textarea
                  placeholder="Conte um pouco de você..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none font-medium"
                  rows={2}
                  disabled={loading}
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400 uppercase ml-1">Senha</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition font-medium"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-indigo-200 flex items-center justify-center ${loading ? 'opacity-80 cursor-not-allowed' : 'hover:bg-indigo-700 active:scale-95'}`}
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Processando...</span>
                </div>
              ) : (
                isSignUp ? 'Criar Minha Conta' : 'Entrar no Facepercy'
              )}
            </button>
          </form>

          <div className="mt-8 flex items-center space-x-2 text-[10px] text-gray-300 justify-center uppercase font-bold tracking-widest">
            <div className="h-px w-8 bg-gray-100"></div>
            <span>Alternar</span>
            <div className="h-px w-8 bg-gray-100"></div>
          </div>

          <button 
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError('');
              setUsername('');
              setPassword('');
            }}
            className="w-full mt-6 text-indigo-600 font-black text-[11px] uppercase tracking-tighter hover:text-indigo-800 transition py-2"
          >
            {isSignUp ? 'Já possui conta? Faça login' : 'Ainda não tem conta? Cadastre-se'}
          </button>
        </div>
      </div>

      <div className="mt-16 text-center text-gray-300 font-bold uppercase tracking-widest text-[9px]">
        <p>© 2024 Facepercy Lab • José paciência Quintas</p>
      </div>
    </div>
  );
};

export default Login;
