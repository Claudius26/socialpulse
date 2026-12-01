import { createContext, useContext } from "react";

export const NotificationsContext = createContext({
  data: null,
  refresh: () => {},
  markRead: () => {},
  markAllRead: () => {},
});

export const useNotifications = () => useContext(NotificationsContext);
