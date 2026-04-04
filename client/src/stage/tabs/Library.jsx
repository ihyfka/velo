import { useState } from "react";
import tabstyle from "./tab-styles.module.css";
import { Bookmarks, History, Likes, Lists } from "./SubTabs";

export function LibraryView() {
  const [libTab, setLibTab] = useState("lists");
  const renderTab = () => {
    switch (libTab) {
      case "lists":
        return <Lists />;

      case "likes":
        return <Likes />;

      case "bookmarks":
        return <Bookmarks />;

      case "history":
        return <History />;

      default:
        return <div style={{ cursor: "auto" }}>Nothing here... yet.</div>;
    }
  };

  const subtabs = [
    { id: "lists", label: "My lists" },
    { id: "likes", label: "Likes" },
    { id: "bookmarks", label: "Bookmarks" },
    { id: "history", label: "History" },
  ];
  return (
    <>
      <div className={tabstyle.container}>
        <div className={tabstyle.box}>
          <div>
            <div className={tabstyle.header}>
              <span>My Library</span>
              <button>New List</button>
            </div>
            <div className={tabstyle["sub-headers"]}>
              {subtabs.map((tab) => (
                <div
                  key={tab.id}
                  className={libTab === tab.id ? tabstyle.active : ""}
                  onClick={() => setLibTab(tab.id)}
                >
                  <span className={tabstyle["active-subtab"]}>
                    {tab.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className={tabstyle["tab-list"]}>{renderTab()}</div>
        </div>
      </div>
    </>
  );
}
