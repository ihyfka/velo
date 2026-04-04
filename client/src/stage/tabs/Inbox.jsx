import tab from "./tab-styles.module.css";
export const InboxView = () => {
  return (
    <>
      <div className={tab.container}>
        <div className={tab.box}>
          <div>
            <div className={tab.header}>
              <span>Inbox</span>
            </div>
            <div className={tab["sub-headers"]}>
              <div className={tab.active}>
                <span className={tab["active-subtab"]}>All</span>
              </div>
            </div>
          </div>
          <div className={tab["tab-list"]}>
            <div>
              <span>Born on a Tuesday.</span>
            </div>
            <div>
              <span>Half of a yellow sun.</span>
            </div>
            <div>
              <span>Fate of a cockroach & other plays.</span>
            </div>
            <div>
              <span>Side effects of autism in children.</span>
            </div>
            <div>
              <span>Born on a Tuesday.</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
