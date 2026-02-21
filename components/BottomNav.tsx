
import React from 'react';

interface BottomNavProps {
  activeTab: 'home' | 'chat' | 'profile';
  onTabChange: (tab: 'home' | 'chat' | 'profile') => void;
  userAvatar: string;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, userAvatar }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto h-16 bg-white border-t border-gray-200 flex items-center justify-around px-4 z-50">
      <button 
        onClick={() => onTabChange('home')}
        className={`p-2 transition ${activeTab === 'home' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
      >
        <svg className="w-7 h-7" fill={activeTab === 'home' ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      </button>
      
      <button 
        onClick={() => onTabChange('chat')}
        className={`p-2 transition ${activeTab === 'chat' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
      >
        <svg className="w-7 h-7" fill={activeTab === 'chat' ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      <button 
        onClick={() => onTabChange('profile')}
        className={`p-0.5 rounded-full border-2 transition ${activeTab === 'profile' ? 'border-indigo-600' : 'border-transparent'}`}
      >
        <img 
          src={userAvatar} 
          className={`w-7 h-7 rounded-full object-cover transition duration-300 ${activeTab === 'profile' ? '' : 'grayscale-[40%]'}`} 
          alt="Profile" 
        />
      </button>
    </nav>
  );
};

export default BottomNav;
