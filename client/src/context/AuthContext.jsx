import { createContext, useContext, useEffect, useState } from "react";
import { base_url } from "@/config/extUrl";

export const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  /* init */
  useEffect(() => {
    const checkIsOnline = () => {
      console.log("just came online now")
      init();
      setIsOnline(true);
    };
    const checkIsOffline = () => {
      setIsOnline(false);
    };
    window.addEventListener("online", checkIsOnline);
    window.addEventListener("offline", checkIsOffline);

    const init = async () => {
      if (!navigator.onLine) {
        setIsLoading(true);
        return;
      }
      try {
        const res = await fetch(`${base_url}/server/user`, {
          credentials: "include",
        });
        if (!res.ok) {
          console.log("currently offline")
          //setUser(null); // 504 for temp offline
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
