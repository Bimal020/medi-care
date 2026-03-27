'use client';

import React, { useState, useEffect, useRef } from 'react';
import DashboardLayout from '@/components/dashboard/DashboardLayout';
import { 
  Send, 
  Search, 
  User, 
  MoreVertical, 
  Paperclip, 
  Smile,
  Clock,
  CheckCheck
} from 'lucide-react';

const MessagesPage = () => {
  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [me, setMe] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetchConversations();
    fetchMe();
  }, []);

  useEffect(() => {
    if (activeConv) {
      fetchMessages(activeConv.id);
    }
  }, [activeConv]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const fetchMe = async () => {
    const res = await fetch('/api/auth/me');
    if (res.ok) setMe(await res.json());
  };

  const fetchConversations = async () => {
    try {
      const res = await fetch('/api/conversations');
      if (res.ok) {
        const data = await res.json();
        setConversations(data);
        if (data.length > 0 && !activeConv) {
          setActiveConv(data[0]);
        }
      }
    } catch (err) {
      console.error('Fetch convo error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (convId) => {
    try {
      const res = await fetch(`/api/conversations/${convId}/messages`);
      if (res.ok) setMessages(await res.json());
    } catch (err) {
      console.error('Fetch messages error:', err);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConv) return;

    try {
      const res = await fetch(`/api/conversations/${activeConv.id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: newMessage }),
      });
      if (res.ok) {
        const msg = await res.json();
        setMessages([...messages, msg]);
        setNewMessage('');
        // Refresh conversations to show last message
        fetchConversations();
      }
    } catch (err) {
      console.error('Send message error:', err);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto h-[calc(100vh-160px)] flex bg-white rounded-[40px] shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Contacts Sidebar */}
        <div className="w-80 border-r border-gray-100 flex flex-col">
          <div className="p-6 border-b border-gray-50">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input 
                type="text" 
                placeholder="Search chats..." 
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-xl text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {conversations.length === 0 ? (
              <div className="p-10 text-center text-gray-400">
                <p className="text-xs font-bold uppercase tracking-widest">No conversations yet</p>
              </div>
            ) : (
              conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setActiveConv(conv)}
                  className={`w-full p-6 flex items-center space-x-4 border-b border-gray-50 transition-all ${
                    activeConv?.id === conv.id ? 'bg-blue-50/50' : 'hover:bg-gray-50/50'
                  }`}
                >
                  <div className="h-12 w-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shrink-0 font-bold">
                    {conv.otherUser.name.charAt(0)}
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="text-sm font-bold text-gray-900 truncate">{conv.otherUser.name}</h4>
                      <span className="text-[10px] text-gray-400 font-medium">
                        {conv.lastMessage ? new Date(conv.lastMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 truncate font-medium">
                      {conv.lastMessage?.text || 'No messages yet'}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        {activeConv ? (
          <div className="flex-1 flex flex-col bg-gray-50/30">
            {/* Header */}
            <div className="p-6 bg-white border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="h-10 w-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold">
                   {activeConv.otherUser.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">{activeConv.otherUser.name}</h3>
                  <div className="flex items-center text-[10px] text-emerald-500 font-bold uppercase tracking-widest">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2 shadow-sm shadow-emerald-200"></div>
                    Online
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors"><Search size={18} /></button>
                <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors"><MoreVertical size={18} /></button>
              </div>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar"
            >
              {messages.map((msg, i) => (
                <div 
                  key={msg.id}
                  className={`flex ${msg.senderId === me?.id ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[70%] space-y-1`}>
                    <div className={`p-4 rounded-3xl text-sm font-medium shadow-sm transition-all ${
                      msg.senderId === me?.id 
                        ? 'bg-blue-600 text-white rounded-tr-none' 
                        : 'bg-white text-gray-700 rounded-tl-none border border-gray-100'
                    }`}>
                      {msg.text}
                    </div>
                    <div className={`flex items-center space-x-1 ${msg.senderId === me?.id ? 'justify-end' : 'justify-start'}`}>
                      <span className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">
                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {msg.senderId === me?.id && <CheckCheck size={12} className="text-blue-400" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-6 bg-white border-t border-gray-100">
              <form onSubmit={handleSendMessage} className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                   <button type="button" className="p-2 text-gray-400 hover:text-blue-600 transition-colors"><Paperclip size={20} /></button>
                   <button type="button" className="p-2 text-gray-400 hover:text-blue-600 transition-colors"><Smile size={20} /></button>
                </div>
                <input 
                  type="text" 
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your message here..."
                  className="flex-1 px-6 py-3.5 bg-gray-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-600 outline-none transition-all placeholder:text-gray-300"
                />
                <button 
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="p-3.5 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition-all disabled:opacity-50 disabled:bg-gray-200 shadow-xl shadow-blue-100 disabled:shadow-none"
                >
                  <Send size={20} />
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-20 bg-gray-50/10">
            <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[32px] flex items-center justify-center mb-8">
               <MessageSquare size={48} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-2 tracking-tighter">Instant Consultations</h3>
            <p className="text-gray-500 font-medium max-w-sm leading-relaxed">
              Select a chat from the sidebar to start messaging with your doctors or patients in real-time.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

// Placeholder for MessageSquare if not imported
const MessageSquare = ({ size, className }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

export default MessagesPage;
