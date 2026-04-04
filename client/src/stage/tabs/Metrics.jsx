import { useState } from "react";
import tabstyle from "./tab-styles.module.css";
export function MetricsView() {
  const [metricsTab, setMetricsTab] = useState("aud");
  function Audience() {
    return (
      <>
        <div>
          <span>private Audience</span>
        </div>
        <div>
          <span>private Audience</span>
        </div>
      </>
    );
  }
  function Publications() {
    return (
      <>
        <div>
          <span>my Publications</span>
        </div>
        <div>
          <span>my Publications</span>
        </div>
        <div>
          <span>my Publications</span>
        </div>
        <div>
          <span>my Publications</span>
        </div>
      </>
    );
  }
  const renderTab = () => {
    switch (metricsTab) {
      case "aud":
        return <Audience />;

      case "pub":
        return <Publications />;

      default:
        return <div style={{ cursor: "auto" }}>Nothing here... yet.</div>;
    }
  };

  const subtabs = [
    { id: "aud", label: "Audience" },
    { id: "pub", label: "Publications" },
  ];
  return (
    <>
      <div className={tabstyle.container}>
        <div className={tabstyle.box}>
          <div>
            <div className={tabstyle.header}>
              <span>Metrics</span>
            </div>
            <div className={tabstyle["sub-headers"]}>
              {subtabs.map((tab) => (
                <div
                  key={tab.id}
                  className={metricsTab === tab.id ? tabstyle.active : ""}
                  onClick={() => setMetricsTab(tab.id)}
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
