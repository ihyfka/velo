import dash from "../dash-styles.module.css";
import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  LibraryIcon,
  InboxIcon,
  MetricsIcon,
  HelpIcon,
} from "./SideIcons";
export const Sidebar = ({ closeSidebar, currentlyVisible }) => {
  const tabs = [
    {
      id: "home",
      label: "Home",
      path: "/feed",
      icon: <HomeIcon />,
    },
    {
      id: "library",
      label: "Library",
      path: "/library",
      icon: <LibraryIcon />,
    },
    {
      id: "inbox",
      label: "Inbox",
      path: "/inbox",
      icon: <InboxIcon />,
    },
    {
      id: "metrics",
      label: "Metrics",
      path: "/metrics",
      icon: <MetricsIcon />,
    },
    {
      id: "help",
      label: "Help",
      path: "/help",
      icon: <HelpIcon />,
    },
  ];

  return (
    <>
      <div
        className={
          currentlyVisible
            ? `${dash.visible} ${dash.sidebar}`
            : dash.sidebar
        }
      >
        <div className={dash["side-holder"]}>
          {tabs.map((tab) => (
            <div className={dash["side-btn"]} key={tab.id}>
              {
                <NavLink
                  onClick={closeSidebar}
                  to={tab.path}
                  className={({ isActive }) =>
                    isActive
                      ? dash["active-tab"]
                      : dash[".side-btn"]
                  }
                >
                  {tab.icon}
                  {tab.label}
                </NavLink>
              }
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
