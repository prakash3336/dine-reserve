import { useEffect, useState } from 'react';
import * as notificationService from '../services/notificationService';

function NotificationBell() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Fetch notifications (mock implementation)
    notificationService.getNotifications().then(setNotifications);
  }, []);

  return (
    <div className="relative">
      <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V5a3 3 0 00-6 0v.083A6 6 0 002 11v3.159c0 .538-.214 1.053-.595 1.436L0 17h5m10 0v1a3 3 0 01-6 0v-1m6 0H9" />
      </svg>
      {notifications.length > 0 && (
        <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
          {notifications.length}
        </span>
      )}
    </div>
  );
}

export default NotificationBell;