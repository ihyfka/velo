// NotFound.jsx
import React from "react";
import "../load/ErrorPages.css";

const NotFound = () => {
  return (
    <div className="error-container">
      <div className="error-404-title">404</div>
      <h1 className="error-title">Page Not Found</h1>
      <p className="error-message">
        The page you are looking for doesn't exist, has been removed, or is
        temporarily unavailable.
      </p>
      <button
        className="error-button"
        onClick={() => (window.location.href = "/")}
      >
        Return to Homepage
      </button>
    </div>
  );
};

export default NotFound;
