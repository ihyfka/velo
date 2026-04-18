import { createContext, useContext, useEffect, useState } from "react";
import { base_url } from "@/config/baseUrl.js";

export const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  /* init */
  useEffect(() => {
    const checkIsOnline = () => {
      init(true);
      setIsOnline(true);
    };
    const checkIsOffline = () => {
      setIsOnline(false);
    };
    window.addEventListener("online", checkIsOnline);
    window.addEventListener("offline", checkIsOffline);

    const init = async (bgCheck = false) => {
      if (!navigator.onLine) {
        setIsLoading(false);
        return;
      }
      if (!bgCheck) setIsLoading(true);

      try {
        const res = await fetch(`${base_url}/server/user`, {
          credentials: "include",
        });
        if (!res.ok) {
          if (res.status === 401) {
            setUser(null);
          } else {
            alert("you are temporarily offline"); /* 504 for temp offline */
          }
        } else {
          const data = await res.json();
          setUser(data.user);
        }
      } catch (error) {
        setUser(null);
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    init();

    /* timer */
    const refreshInterval = setInterval(
      () => {
        if (navigator.onLine) {
          init();
        }
      },
      1000 * 60 * 10,
    );

    /* clean listener */
    return () => {
      window.removeEventListener("online", checkIsOnline);
      window.removeEventListener("offline", checkIsOffline);
      clearInterval(refreshInterval);
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, isOnline }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
