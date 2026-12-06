'use client';

import React, { useState } from 'react';

import { ChatMessage } from './Types/chat';
import { ChatThread } from './community.ChatThread';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    sender: 'them',
    senderName: 'Sarah Chen',
    avatar: 'https://i.pravatar.cc/150?u=sarah1',
    timestamp: '10:30 AM',
    text: 'Hey Mark, I found this great resource for our Advanced Algorithms project.',
  },
  {
    id: 'm2',
    sender: 'them',
    senderName: 'Sarah Chen',
    avatar: 'https://i.pravatar.cc/150?u=sarah1',
    timestamp: '10:30 AM',
    attachment: {
      fileName: 'Complexity_Analysis_Overview.pdf',
      category: 'Learning Resource',
      size: '1.2 MB',
      pages: '3 pages',
    },
  },
  {
    id: 'm3',
    sender: 'them',
    senderName: 'Sarah Chen',
    avatar: 'https://i.pravatar.cc/150?u=sarah1',
    timestamp: '10:30 AM',
    text: 'It breaks down dynamic programming really well.',
  },
  {
    id: 'm4',
    sender: 'me',
    senderName: 'Mark D.',
    timestamp: '10:35 AM',
    text: 'Oh, perfect timing! I was just getting stuck on that chapter.',
    isRead: true,
  },
  {
    id: 'm5',
    sender: 'me',
    senderName: 'Mark D.',
    timestamp: '10:35 AM',
    text: "Have you looked at the professor's notes on the discussion forum?",
    isRead: true,
  },
  {
    id: 'm6',
    sender: 'me',
    senderName: 'Mark D.',
    timestamp: '10:35 AM',
    sharedQuestion: {
      title: 'What is the optimal approach for the Traveling Salesperson Problem?',
      subtitle: 'Shared Question',
      sourceGroup: 'Algorithms Study Group',
      repliesCount: 15,
    },
    isRead: true,
  },
  {
    id: 'm7',
    sender: 'them',
    senderName: 'Sarah Chen',
    avatar: 'https://i.pravatar.cc/150?u=sarah1',
    timestamp: '10:31 AM',
    text: 'Hey Mark, I found this great resource for our Advanced Algorithms project.',
    isNew: true,
  },
];

export default function DirectChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);

  const handleSendMessage = (text: string) => {
    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const outgoing: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'me',
      senderName: 'Mark D.',
      timestamp: now,
      text,
      isRead: false,
    };

    setMessages((prev) => [...prev, outgoing]);
  };

  return (
    <ChatThread
      recipientName="Sarah Chen"
      recipientRole="Computer Science Student"
      isOnline
      recipientAvatar="https://i.pravatar.cc/150?u=sarah1"
      messages={messages}
      onSendMessage={handleSendMessage}
      
    />
  );
}