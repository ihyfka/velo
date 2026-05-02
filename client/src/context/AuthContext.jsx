import { createContext, useContext, useEffect, useState } from "react";
import { base_url } from "@/config/baseUrl.js";

export const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  /* init */
  const init = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${base_url}/server/user`, {
        credentials: "include",
      });

      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else if (res.status === 401) {
        setUser(null);
      }
    } catch (err) {
      console.error(err);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  /* background refresh */
  const bgRefresh = async () => {
    try {
      const res = await fetch(`${base_url}/server/user`, {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      }
    } catch (err) {
      console.error("Refresh failed", err);
    }
  };

  useEffect(() => {
    init();

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    const refreshInterval = setInterval(
      () => {
        if (navigator.onLine) bgRefresh();
      },
      1000 * 60 * 10,
    );

    const handleFocus = () => {
      if (navigator.onLine) bgRefresh();
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        bgRefresh();
      }
    };

    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    /* clean listeners */
    return () => {
      clearInterval(refreshInterval);
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, isOnline }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
