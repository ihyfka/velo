import { createContext, useContext, useEffect, useState } from "react";
import { base_url } from "@/config/baseUrl.js";

export const AuthContext = createContext({});
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [currentStatus, setCurrentStatus] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const init = async () => {
    try {
      const res = await fetch(`${base_url}/server/user`, {
        credentials: "include",
      });

      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else if (res.status === 503 || res.status === 500) {
        setCurrentStatus("server_error");
      } else {
        setUser(null);
      }
    } catch (e) {
      if (!navigator.onLine) {
        setCurrentStatus("offline");
      } else {
        setCurrentStatus("server_error");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    init();
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, currentStatus }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);