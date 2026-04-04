import dash from "../dash-styles.module.css";
import { Sidebar } from "./SideBar";
import { AdSpace } from "./AdSpace";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import { contentFeedRoutes } from "@/routes/contentFeedRoutes";

export const MainView = ({ currentlyVisible, closeSidebar }) => {
  const location = useLocation();
  const isArticleOpen = location.pathname.includes("/article");
  return (
    <>
      <div
        className={
          isArticleOpen
            ? `${dash["reader-container"]} ${dash.container}`
            : dash.container
        }
      >
        <Sidebar
          closeSidebar={closeSidebar}
          currentlyVisible={currentlyVisible}
        />

        <Routes>
          <Route path="/loading" element={<Navigate to="/feed" replace />} />
          <Route path="/" element={<Navigate to="/feed" replace />} />
          {contentFeedRoutes}
        </Routes>
        {!isArticleOpen && <AdSpace />}
      </div>
    </>
  );
};
