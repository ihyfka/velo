import { Outlet } from "react-router-dom";
import { Article } from "./Article";
import article from "./article-styles.module.css";

export const ArticlePreview = () => {
  return (
    <>
      <div className={article["content-container"]}>
        <div className={article["sub-header"]}>
          <div>
            <span>Feed</span>
          </div>
        </div>
        <Article />
        <Outlet />
      </div>
    </>
  );
};
