import { useAuth } from "@/context/AuthContext";
import styles from "./profile.module.css";

export const Header = () => {
  const { user } = useAuth();

  return (
    <header className={styles["profile-header"]}>
      <img
        src={user?.avatar_url}
        alt={user?.name}
        className={styles["profile-avatar"]}
      />

      <div className={styles["profile-info"]}>
        <div className={styles["profile-title-row"]}>
          <h1 className={styles["profile-name"]}>{user?.name}</h1>
          <span className={styles["profile-username"]}>{user?.username}</span>
          <button className={styles["follow-btn"]}>Create</button>
          <button className={styles["follow-btn"]}>Edit</button>
        </div>

        <div className={styles["profile-stats"]}>
          <div className={styles["stat-item"]}>
            <strong>{user?.stats?.followers}</strong> Followers
          </div>
          <div className={styles["stat-item"]}>
            <strong>{user?.stats?.following}</strong> Following
          </div>
          <div className={styles["stat-item"]}>
            <strong>{user?.stats?.likes}</strong> Likes
          </div>
        </div>

        <p className={styles["profile-bio"]}>{user?.bio}</p>
      </div>
    </header>
  );
};
