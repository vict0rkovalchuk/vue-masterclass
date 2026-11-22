import { ref } from "vue";

interface Notification {
  id: string;
  message: string;
}

const notifications = ref<Notification[]>([]);

const addNotification = (message: string) => {
  const id = crypto.randomUUID();

  notifications.value.push({ id, message });

  setTimeout(() => removeNotification(id), 5000);
}

const removeNotification = (id: string) => {
  notifications.value = notifications.value.filter(notification => notification.id !== id);
}

export function useNotifications() {
  return {
    notifications,
    addNotification,
    removeNotification
  }
}