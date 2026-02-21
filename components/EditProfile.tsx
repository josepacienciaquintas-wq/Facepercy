
import React, { useState, useRef } from 'react';
import { User } from '../types';

interface EditProfileProps {
  user: User;
  onSave: (updatedUser: User) => void;
  onClose: () => void;
}

const EditProfile: React.FC<EditProfileProps> = ({ user, onSave, onClose }) => {
  const [formData, setFormData] = useState<User>( { ...user });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-[150] bg-white animate-in slide-in-from-bottom duration-300">
      <header className="px-4 py-4 flex items-center justify-between border-b border-gray-100">
        <button onClick={onClose} className="text-gray-700">Cancelar</button>
        <h2 className="font-bold text-lg">Editar Perfil</h2>
        <button onClick={handleSave} className="text-indigo-600 font-bold">Concluir</button>
      </header>

      <div className="p-6 flex flex-col items-center">
        <div 
          className="relative group cursor-pointer mb-8" 
          onClick={handleImageClick}
        >
          <img 
            src={formData.avatar} 
            className="w-24 h-24 rounded-full object-cover border-2 border-gray-100 shadow-sm" 
            alt="Avatar" 
          />
          <div className="absolute inset-0 bg-black/40 rounded-full flex flex-col items-center justify-center text-white text-[10px] font-bold opacity-0 group-hover:opacity-100 transition duration-200">
            <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            ALTERAR FOTO
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*"
          />
        </div>

        <div className="w-full space-y-6">
          <div className="border-b border-gray-100 pb-2">
            <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Nome de usuário</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full py-1 text-base focus:outline-none placeholder:text-gray-300"
              placeholder="@seu_usuario"
            />
          </div>
          <div className="border-b border-gray-100 pb-2">
            <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Biografia</label>
            <textarea
              value={formData.bio || ''}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full py-1 text-base focus:outline-none resize-none placeholder:text-gray-300"
              rows={2}
              placeholder="Conte algo sobre você..."
            />
          </div>
          <div className="border-b border-gray-100 pb-2">
            <label className="text-xs text-gray-400 font-semibold uppercase tracking-wider">URL do Avatar (Opcional)</label>
            <input
              type="text"
              value={formData.avatar.startsWith('data:') ? 'Imagem carregada do dispositivo' : formData.avatar}
              onChange={(e) => !e.target.value.includes('carregada') && setFormData({ ...formData, avatar: e.target.value })}
              disabled={formData.avatar.startsWith('data:')}
              className={`w-full py-1 text-sm focus:outline-none ${formData.avatar.startsWith('data:') ? 'text-gray-400 italic' : 'text-gray-600'}`}
              placeholder="https://link-da-imagem.com/foto.jpg"
            />
            {formData.avatar.startsWith('data:') && (
              <button 
                onClick={() => setFormData({...formData, avatar: user.avatar})}
                className="text-[10px] text-indigo-600 font-bold mt-1"
              >
                RESTAURAR ORIGINAL
              </button>
            )}
          </div>
        </div>
      </div>
      
      <div className="mt-auto p-4 text-center">
        <p className="text-[10px] text-gray-300">Informações pessoais são salvas apenas localmente nesta sessão.</p>
      </div>
    </div>
  );
};

export default EditProfile;
