import { useState } from "react";
import styles from "./profile.module.css";
import { Header } from "./Header";
import { Tabs } from "./Tabs";
import { ProfileCard } from "./ProfileCard";

import { articles } from "./Mock.js";
import { useProfile } from "@/context/ProfileContext";

export const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("popular");
  const prf = useProfile();
  console.log(prf)

  return (
    <div className={styles["profile-container"]}>
      <Header />

      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <section className={styles["article-feed"]}>
        {articles[activeTab].length === 0 ? (
          <div className={styles["empty-state"]}>
            <span>✦</span>
            No articles here yet.
          </div>
        ) : (
          articles[activeTab].map((work) => (
            <ProfileCard key={work.id} work={work} />
          ))
        )}
      </section>
    </div>
  );
};
