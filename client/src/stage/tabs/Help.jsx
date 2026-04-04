import tab from "./tab-styles.module.css";
export const HelpView = () => {
  return (
    <>
      <div className={tab.container}>
        <div className={tab.box}>
          <div>
            <div className={tab.header}>
              <span>Help</span>
            </div>
          </div>

          <div>
            <div className={tab["help-msg"]}>
              <span>
                Having issues? Reach out to us and we'll work to resolve the
                issue as soon as possible.
              </span>
            </div>
            <div className={tab.feedback}>
              <textarea
                name="Help"
                placeholder="Feedback"
                minLength="10"
                maxLength="250"
                autoFocus
                required
                type="text"
              ></textarea>
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
