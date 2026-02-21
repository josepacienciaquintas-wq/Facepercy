
import React, { useState } from 'react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
  onFollowToggle?: (userId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onFollowToggle }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [isFollowing, setIsFollowing] = useState(post.user.isFollowing || false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    if (onFollowToggle) onFollowToggle(post.user.id);
  };

  return (
    <div className="bg-white mb-2 last:mb-0">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center space-x-3">
          <img src={post.user.avatar} className="w-8 h-8 rounded-full border border-gray-100" alt={post.user.username} />
          <div className="flex items-center space-x-2">
            <h4 className="text-sm font-bold leading-tight">{post.user.username}</h4>
            <span className="text-gray-300">•</span>
            <button 
              onClick={handleFollow}
              className={`text-sm font-bold transition-colors ${isFollowing ? 'text-gray-400' : 'text-indigo-600'}`}
            >
              {isFollowing ? 'Seguindo' : 'Seguir'}
            </button>
          </div>
        </div>
        <button className="text-gray-400">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" /></svg>
        </button>
      </div>

      {/* Post Image */}
      <div className="aspect-square bg-gray-100 overflow-hidden relative" onDoubleClick={handleLike}>
        <img src={post.imageUrl} className="w-full h-full object-cover" alt="Post content" />
      </div>

      {/* Post Actions */}
      <div className="p-3 space-y-2">
        <div className="flex items-center space-x-4">
          <button onClick={handleLike} className={`${isLiked ? 'text-red-500' : 'text-gray-700'} hover:scale-110 transition active:scale-90`}>
            {isLiked ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
            )}
          </button>
          <button className="text-gray-700 hover:scale-110 transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
          </button>
          <button className="text-gray-700 hover:scale-110 transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
          </button>
        </div>
        
        <p className="text-sm font-bold">{likesCount.toLocaleString()} curtidas</p>
        
        <div className="text-sm leading-snug">
          <span className="font-bold mr-2">{post.user.username}</span>
          {post.caption}
        </div>
        
        <div className="text-[10px] text-gray-400 uppercase mt-1">{post.timeAgo}</div>
      </div>
    </div>
  );
};

export default PostCard;
