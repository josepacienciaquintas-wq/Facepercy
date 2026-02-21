
export interface User {
  id: string;
  username: string;
  avatar: string;
  password?: string; // Added for mock login logic
  bio?: string;
  isFollowing?: boolean;
}

export interface Post {
  id: string;
  user: User;
  imageUrl: string;
  caption: string;
  likes: number;
  timeAgo: string;
  commentsCount: number;
}

export interface Story {
  id: string;
  user: User;
  hasUnread: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'other' | 'ai';
  text: string;
  timestamp: Date;
}

export interface ChatThread {
  id: string;
  user: User;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}
