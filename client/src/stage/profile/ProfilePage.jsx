import { useState } from "react";
import styles from "./profile.module.css";
import { Header } from "./Header";
import { Tabs } from "./Tabs";
import { ProfileCard } from "./ProfileCard.jsx";

import { user, articles } from "./Mock.js";

export const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("popular");

  return (
    <div className={styles["profile-container"]}>
      <Header user={user} />

      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <section className={styles["article-feed"]}>
        {articles[activeTab].length === 0 ? (
          <div className={styles["empty-state"]}>
            <span>✦</span>
            No articles here yet.
          </div>
        ) : (
          articles[activeTab].map((article) => (
            <ProfileCard key={article.id} article={article} />
          ))
        )}
      </section>
    </div>
  );
};
