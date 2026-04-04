import styles from "./profile.module.css";
export const ProfileCard = ({ article }) => {
  return (
    <article className={styles["article-card"]}>
      <h2 className={styles["article-title"]}>{article.title}</h2>

      <div className={styles["article-meta"]}>
        <span>{article.date}</span>
        <span className={styles["dot-separator"]}>·</span>
        <span>{article.readTime}</span>
      </div>
    </article>
  );
};
