import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications muss innerhalb eines NotificationProvider verwendet werden');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Simuliere eingehende Benachrichtigungen
    const interval = setInterval(() => {
      const randomNotifications = [
        {
          id: Date.now(),
          type: 'mission',
          title: 'Neuer Notfall-Einsatz',
          message: 'Verletzte Katze in der Hauptstraße gemeldet',
          priority: 'high',
          timestamp: new Date(),
          read: false,
        },
        {
          id: Date.now() + 1,
          type: 'animal',
          title: 'Tier vermittelt',
          message: 'Hund "Bella" wurde erfolgreich vermittelt',
          priority: 'low',
          timestamp: new Date(),
          read: false,
        },
        {
          id: Date.now() + 2,
          type: 'call',
          title: 'Wichtiger Anruf',
          message: 'Dringender Rückruf von Tierarzt Dr. Schmidt',
          priority: 'medium',
          timestamp: new Date(),
          read: false,
        },
      ];

      // Zufällige Benachrichtigung alle 30-60 Sekunden
      if (Math.random() > 0.7) {
        const randomNotification = randomNotifications[Math.floor(Math.random() * randomNotifications.length)];
        addNotification(randomNotification);
      }
    }, 45000);

    return () => clearInterval(interval);
  }, []);

  const addNotification = (notification) => {
    setNotifications(prev => [notification, ...prev.slice(0, 49)]); // Maximal 50 Benachrichtigungen
    setUnreadCount(prev => prev + 1);
    
    // Toast-Benachrichtigung anzeigen
    const toastOptions = {
      duration: 5000,
      icon: getNotificationIcon(notification.type),
    };

    if (notification.priority === 'high') {
      toast.error(`${notification.title}: ${notification.message}`, toastOptions);
    } else if (notification.priority === 'medium') {
      toast(`${notification.title}: ${notification.message}`, toastOptions);
    } else {
      toast.success(`${notification.title}: ${notification.message}`, toastOptions);
    }
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    );
    setUnreadCount(0);
  };

  const clearNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'mission': return '🚑';
      case 'animal': return '🐾';
      case 'call': return '📞';
      default: return '📢';
    }
  };

  const value = {
    notifications,
    unreadCount,
    addNotification,
    markAsRead,
    markAllAsRead,
    clearNotifications,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};