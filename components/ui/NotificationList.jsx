'use client';

import React, { useEffect, useState } from 'react';

const NotificationList = ({ userId }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (userId) fetchNotifications();
  }, [userId]);

  const fetchNotifications = async () => {
    try {
      const res = await fetch(`/api/notifications?userId=${userId}`);
      if (res.ok) {
        const data = await res.json();
        setNotifications(data);
        setUnreadCount(data.filter(n => !n.isRead).length);
      }
    } catch (err) { console.error(err); }
  };

  const markAsRead = async (id) => {
    try {
      await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      fetchNotifications();
    } catch (err) { console.error(err); }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 bg-gray-50 border-b flex justify-between items-center">
        <h3 className="font-bold text-gray-900">Notifications</h3>
        {unreadCount > 0 && <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{unreadCount} New</span>}
      </div>
      <div className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-sm text-gray-500">No notifications yet.</div>
        ) : (
          notifications.map(n => (
            <div 
              key={n.id} 
              className={`p-4 transition-colors hover:bg-gray-50 cursor-pointer ${!n.isRead ? 'bg-blue-50/30 border-l-4 border-blue-500' : ''}`}
              onClick={() => markAsRead(n.id)}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="text-sm font-bold text-gray-900">{n.title}</span>
                <span className="text-[10px] text-gray-400">{new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <p className="text-xs text-gray-600 line-clamp-2">{n.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationList;
