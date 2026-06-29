import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { useAuth } from '../../hooks/useAuth';
import NotificationList from '../../components/notification/NotificationList';

export const BuyerNotifications = () => {
  const { notifications, markNotificationRead, clearNotifications, currentUser } = useAuth();

  return (
    <DashboardLayout>
      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        
        <div>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>Notification Center</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Stay informed on bid status updates, payment releases, and listings changes.
          </p>
        </div>

        <NotificationList
          notifications={notifications}
          onMarkAsRead={markNotificationRead}
          onClearAll={() => clearNotifications(currentUser.id)}
        />

      </div>
    </DashboardLayout>
  );
};

export default BuyerNotifications;
