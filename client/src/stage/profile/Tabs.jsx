import styles from "./profile.module.css";
export const Tabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className={styles["tabs-section"]}>
      <div className={styles["tabs-nav"]}>
        <button
          className={`${styles["tab-btn"]} ${activeTab === "popular" ? styles.active : ""}`}
          onClick={() => setActiveTab("popular")}
        >
          <span>Popular Works</span>
        </button>

        <button
          className={`${styles["tab-btn"]} ${activeTab === "recent" ? styles.active : ""}`}
          onClick={() => setActiveTab("recent")}
        >
          <span>Recent Works</span>
        </button>

        <button
          className={`${styles["tab-btn"]} ${activeTab === "drafts" ? styles.active : ""}`}
          onClick={() => setActiveTab("drafts")}
        >
          <span>Drafts</span>
        </button>
      </div>
    </div>
  );
};
