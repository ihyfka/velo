import styles from "./profile.module.css";

export const ProfileSkeleton = () => {
  const lines = ["100%", "90%", "85%", "60%"];

  return (
    <div className={styles["skeleton-container"]}>
      <div className={styles["profile-page-skeleton"]}>
        <div className={styles["profile-main-section-skeleton"]}>
          <div
            className={`${styles["skeleton-element"]} ${styles["skeleton-circle"]} ${styles["profile-pic-skeleton"]}`}
          />

          <div className={styles["desktop-info-block"]}>
            <div className={`${styles["flex-between"]} ${styles["mb-16"]}`}>
              <div
                className={`${styles["skeleton-element"]} ${styles["skeleton-text-line"]} ${styles["w-180"]}`}
              />
              <div className={styles["desktop-actions-skeleton"]} />
            </div>

            <div className={styles["profile-bio-skeleton"]}>
              {lines.map((w, i) => (
                <div
                  key={i}
                  className={`${styles["skeleton-element"]} ${styles["skeleton-text-line"]}`}
                  style={{ width: w }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className={styles["tabs-skeleton"]}>
          {["100px", "100px", "80px"].map((w, i) => (
            <div
              key={i}
              className={`${styles["skeleton-element"]} ${styles["skeleton-text-line"]}`}
              style={{ width: w }}
            />
          ))}
        </div>

        <div className={styles["content-list-skeleton"]}>
          {[...Array(3)].map((_, i) => (
            <div key={i} className={styles["content-item-skeleton"]}>
              <div
                className={`${styles["skeleton-element"]} ${styles["skeleton-title"]} ${styles["w-70"]}`}
              />
              <div
                className={`${styles["skeleton-element"]} skeleton-meta ${styles["w-120"]}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
