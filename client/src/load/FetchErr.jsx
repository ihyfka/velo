// FetchError.jsx
import "./ErrorPages.css";

const FetchError = ({ onRetry }) => {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <h1 className="error-title">Couldn't Load Resource</h1>
      <p className="error-message">
        We encountered an error while trying to fetch the data. The server might
        be busy or experiencing issues.
      </p>
      <button className="error-button error-button-outline" onClick={onRetry}>
        Try Again
      </button>
    </div>
  );
};

export default FetchError;
