
import React from 'react';
import { Story } from '../types';

interface StoriesProps {
  stories: Story[];
}

const Stories: React.FC<StoriesProps> = ({ stories }) => {
  return (
    <div className="flex space-x-4 p-4 overflow-x-auto no-scrollbar border-b border-gray-100">
      {stories.map((story) => (
        <div key={story.id} className="flex flex-col items-center space-y-1 flex-shrink-0 group cursor-pointer">
          <div className={`p-[2px] rounded-full ${story.hasUnread ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600' : 'bg-gray-200'}`}>
            <div className="p-[2px] bg-white rounded-full">
              <img 
                src={story.user.avatar} 
                className="w-14 h-14 rounded-full object-cover group-hover:scale-105 transition duration-200" 
                alt={story.user.username} 
              />
            </div>
          </div>
          <span className="text-[11px] text-gray-600 truncate w-16 text-center">{story.user.username}</span>
        </div>
      ))}
    </div>
  );
};

export default Stories;
