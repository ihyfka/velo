// Offline.jsx
import React, { useState, useEffect } from "react";
import "./ErrorPages.css";

const Offline = () => {
  // Initialize state based on the browser's current online status
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Cleanup listeners on unmount
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Don't render anything if the user is online
  if (isOnline) {
    return null;
  }

  return (
    <div className="error-container">
      <div className="error-icon">📡</div>
      <h1 className="error-title">You're Offline</h1>
      <p className="error-message">
        It seems you've lost your internet connection. Please check your network
        settings and try again.
      </p>
      <button className="error-button" onClick={() => window.location.reload()}>
        Refresh Page
      </button>
    </div>
  );
};

export default Offline;
