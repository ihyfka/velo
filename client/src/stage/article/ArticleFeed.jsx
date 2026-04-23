import { Outlet } from "react-router-dom";
import { Article } from "./Article";
import article from "./article-styles.module.css";
const subtabs = [
  { id: "Feed", label: "Feed" },
  { id: "Following", label: "Following" },
];
export const ArticleFeed = () => {
  return (
    <>
      <div className={article["content-container"]}>
        <div className={article["sub-header"]}>
          <div>
            <span>Feed</span>
            {/* {subtabs.map((tab) => (
              <button
                key={tab.id}
                //className={libTab === tab.id ? tabstyle.active : ""}
                //onClick={() => setLibTab(tab.id)}
              >
                <span>{tab.label}</span>
              </button>
            ))} */}
          </div>
        </div>

        <Article />
        <Outlet />
      </div>
    </>
  );
};
