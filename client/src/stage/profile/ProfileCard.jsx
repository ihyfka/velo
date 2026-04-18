import styles from "./profile.module.css";
export const ProfileCard = ({ work }) => {
  return (
    <article className={styles["article-card"]}>
      <h2 className={styles["article-title"]}>{work?.title}</h2>

      <div className={styles["article-meta"]}>
        <span>{work?.date}</span>
        <span className={styles["dot-separator"]}>·</span>
        <span>{work?.readTime}</span>
      </div>
    </article>
  );
};
