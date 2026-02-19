import { useEffect } from "react";
import { useNotificationStore } from "./notification.store";
export default function NotificationBell() {
  const { notifications, addNotification } = useNotificationStore();
  useEffect(() => {
    const interval = setInterval(() => {
      addNotification("someone liked your post 📩");
    }, 10000);
    return () => clearInterval(interval);
  }, [addNotification]);
  return (
    <div className="relative">
      🔔
      {notifications.length > 0 && (
        <span className="ml-1 text-red-500">{notifications.length}</span>
      )}
    </div>
  );
}
