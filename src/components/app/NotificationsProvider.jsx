import { useCallback, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { selectAuthToken } from "../../features/auth/authSlice";
import {
  getNotifications, markNotificationRead, markAllNotificationsRead,
} from "../../api/notificationsApi";
import { NotificationsContext } from "./notificationsContext";

const POLL_MS = 5 * 60 * 1000;

/** Loads the user's notifications on login, on tab focus and every 5 minutes. */
export default function NotificationsProvider({ children }) {
  const token = useSelector(selectAuthToken);
  const [data, setData] = useState(null);

  const refresh = useCallback(() => {
    getNotifications(token).then(setData).catch(() => {});
  }, [token]);

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, POLL_MS);
    const onFocus = () => document.visibilityState === "visible" && refresh();
    document.addEventListener("visibilitychange", onFocus);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onFocus);
    };
  }, [refresh]);

  const markRead = useCallback((id) => {
    setData((d) => {
      if (!d) return d;
      const target = d.items.find((i) => i.id === id);
      if (!target || target.read) return d;
      return {
        ...d,
        unread: Math.max(0, d.unread - 1),
        items: d.items.map((i) => (i.id === id ? { ...i, read: true } : i)),
      };
    });
    markNotificationRead(token, id).catch(() => {});
  }, [token]);

  const markAllRead = useCallback(() => {
    setData((d) => d && { ...d, unread: 0, items: d.items.map((i) => ({ ...i, read: true })) });
    markAllNotificationsRead(token).catch(() => {});
  }, [token]);

  const value = useMemo(() => ({ data, refresh, markRead, markAllRead }), [data, refresh, markRead, markAllRead]);
  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}
