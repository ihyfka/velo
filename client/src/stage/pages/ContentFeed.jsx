import dash from "../dash-styles.module.css";
import { Nav } from "../components/Nav";
import { MainView } from "../components/MainView";
import { useState } from "react";
export const ContentFeed = () => {
  const [isVisible, setIsVisible] = useState(false);
  const toggleSidebar = () => {
    setIsVisible((prev) => !prev);
  };
  const closeSidebar = () => {
    setIsVisible(false);
  };
  return (
    <>
      <div className={dash.feed}>
        <Nav showSideBar={toggleSidebar} />
        <MainView currentlyVisible={isVisible} closeSidebar={closeSidebar} />
      </div>
    </>
  );
};
