import editor from "./writer-styles.module.css";

export const Toast = ({ status, onClose }) => {
  if (status.state === "idle") return null;

  return (
    <div className={editor["toast-container"]}>
      <div
        className={[editor.toast, editor[status.state]]
          .filter(Boolean)
          .join(" ")}
        role="alert"
        aria-live="assertive"
      >
        <span>{status.message}</span>

        {status.state !== "loading" && (
          <button
            className={editor["toast-close-btn"]}
            onClick={onClose}
            aria-label="Close notification"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 25 25"
              fill="none"
              stroke="#f9f9f9"
              strokeWidth="2"
            >
              <line x1="6" y1="6" x2="19" y2="19"></line>
              <line x1="6" y1="19" x2="19" y2="6"></line>
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};
