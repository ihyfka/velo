import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

export const ProfileContext = createContext({});

export function ProfileProvider({ children }) {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!user) return;
    
    const fetchProfile = async () => {
      const res = await fetch(`/server/profile/${user.id}`, {
        credentials: "include",
      });
      const data = await res.json();
      setProfile(data.profile);
    };

    fetchProfile();
  }, [user]);

  return (
    <ProfileContext.Provider value={{ user, profile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export const useProfile = () => useContext(ProfileContext);
export const articles = () => {}