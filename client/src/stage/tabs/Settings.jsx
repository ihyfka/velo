import { useState, useEffect } from "react";
const tabs = [
  {
    id: "home",
    label: "Profile",
    path: "/feed",
    // icon: <HomeIcon />,
  },
  {
    id: "library",
    label: "Library",
    path: "/library",
    // icon: <LibraryIcon />,
  },
  {
    id: "inbox",
    label: "Inbox",
    path: "/inbox",
    // icon: <InboxIcon />,
  },
  {
    id: "metrics",
    label: "Metrics",
    path: "/metrics",
    // icon: <MetricsIcon />,
  },
  {
    id: "settings",
    label: "Settings",
    path: "/settings?from=side-menu",
    // icon: <SettingsIcon />,
  },
];

import styles from "./tab-styles.module.css";

export function Settings() {
  const [settingsTab, setSettingsTab] = useState("profile");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (tab) setSettingsTab(tab);
  }, []);

  const handleLogout = async () => {
    console.log("Logging out of current session...");
  };

  const handleLogoutAll = async () => {
    console.log("Revoking all active sessions...");
  };

  function Profile() {
    return (
      <>
        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]}>Public Identity</span>
          <span className={styles["card-desc"]}>
            This information will appear on your author page.
          </span>
          <article className={styles["form-group"]}>
            <label>Name</label>
            <input type="text" defaultValue="John Doe" />
          </article>
          <article className={styles["form-group"]}>
            <label>Username</label>
            <input type="text" defaultValue="@johndoe" />
          </article>
          <article className={styles["form-group"]}>
            <label>Short Bio</label>
            <textarea placeholder="Write a brief introduction for your readers..." />
          </article>
        </section>

        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]}>Social Links</span>
          <article className={styles["form-group"]}>
            <label>Personal Website</label>
            <input type="url" placeholder="https://yourdomain.com" />
          </article>
          <article className={styles["form-group"]}>
            <label>Twitter / X</label>
            <input type="url" placeholder="https://twitter.com/..." />
          </article>
        </section>
        <button className={styles["btn-primary"]}>Save Profile</button>
      </>
    );
  }

  function Account() {
    return (
      <>
        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]}>Email Configuration</span>
          <article className={styles["form-group"]}>
            <label>Primary Email</label>
            <input type="email" defaultValue="john@example.com" disabled />
          </article>
          <button className={styles["btn-secondary"]}>
            Update Email Address
          </button>
        </section>

        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]}>Connected Accounts</span>
          <span className={styles["card-desc"]}>
            Connect external accounts to log in faster.
          </span>
          <article className={styles["btn-group"]}>
            <button className={styles["btn-secondary"]}>Connect Google</button>
            <button className={styles["btn-secondary"]}>Connect GitHub</button>
          </article>
        </section>

        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]} style={{ color: "#dc2626" }}>
            Danger Zone
          </span>
          <span className={styles["card-desc"]}>
            Permanently delete your Velo account and all published articles.
            This action is irreversible.
          </span>
          <button className={styles["btn-danger-outline"]}>
            Delete Account
          </button>
        </section>
      </>
    );
  }

  function Security() {
    return (
      <>
        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]}>Password</span>
          <span className={styles["card-desc"]}>
            Ensure your account is using a long, random password.
          </span>
          <article className={styles["form-group"]}>
            <label>Current Password</label>
            <input type="password" placeholder="••••••••" />
          </article>
          <article className={styles["form-group"]}>
            <label>New Password</label>
            <input type="password" placeholder="••••••••" />
          </article>
          <button className={styles["btn-secondary"]}>Update Password</button>
        </section>

        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]}>
            Two-Factor Authentication
          </span>
          <span className={styles["card-desc"]}>
            Add an extra layer of security to your account.
          </span>
          <button className={styles["btn-primary"]}>Enable 2FA</button>
        </section>

        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]}>Session Management</span>
          <span className={styles["card-desc"]}>
            Manage your active sessions. If you notice suspicious activity, log
            out of all devices.
          </span>
          <article className={styles["btn-group"]}>
            <button
              className={styles["btn-danger-outline"]}
              onClick={handleLogout}
            >
              Log Out Current Device
            </button>
            <button
              className={styles["btn-danger-solid"]}
              onClick={handleLogoutAll}
            >
              Log Out of All Devices
            </button>
          </article>
        </section>
      </>
    );
  }

  function Preferences() {
    return (
      <>
        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]}>Reading Experience</span>
          <article className={styles["checkbox-group"]}>
            <input type="checkbox" id="history" defaultChecked />
            <label htmlFor="history">
              Track Reading History
              <span>
                Allow Velo to recommend articles based on your reading history.
              </span>
            </label>
          </article>
          <button
            className={styles["btn-secondary"]}
            style={{ marginTop: "1rem" }}
          >
            Clear Reading History
          </button>
        </section>

        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]}>Publishing</span>
          <article className={styles["form-group"]}>
            <label>Default Editor Mode</label>
            <select>
              <option value="rich">Rich Text (WYSIWYG)</option>
              <option value="markdown">Markdown</option>
            </select>
          </article>
        </section>
      </>
    );
  }

  function Appearance() {
    return (
      <>
        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]}>Interface</span>
          <article className={styles["form-group"]}>
            <label>Color Theme</label>
            <select>
              <option value="system">System Default</option>
              <option value="light">Light Mode</option>
              <option value="dark">Dark Mode</option>
            </select>
          </article>
        </section>

        <section className={styles["setting-card"]}>
          <span className={styles["card-title"]}>Typography</span>
          <article className={styles["form-group"]}>
            <label>Reading Font</label>
            <select>
              <option value="sans">Sans-serif (Modern)</option>
              <option value="serif">Serif (Classic)</option>
              <option value="mono">Monospace</option>
            </select>
          </article>
        </section>
      </>
    );
  }

  const renderTab = () => {
    switch (settingsTab) {
      case "profile":
        return <Profile />;
      case "account":
        return <Account />;
      case "security":
        return <Security />;
      case "pref":
        return <Preferences />;
      case "theme":
        return <Appearance />;
      default:
        return <div style={{ cursor: "auto" }}>Nothing here... yet.</div>;
    }
  };

  const subtabs = [
    { id: "profile", label: "Profile" },
    { id: "account", label: "Account" },
    { id: "security", label: "Security" },
    { id: "pref", label: "Preferences" },
    { id: "theme", label: "Appearance" },
  ];

  return (
    <>
      <div className={styles.container}>
        <div className={styles.box}>
          <div>
            <div className={styles.header}>
              <span>Settings</span>
            </div>
            <div className={styles["sub-headers"]}>
              {subtabs.map((tab) => (
                <button
                  key={tab.id}
                  className={settingsTab === tab.id ? styles.active : ""}
                  onClick={() => setSettingsTab(tab.id)}
                >
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className={styles["tab-list"]}>{renderTab()}</div>
        </div>
      </div>
    </>
  );
}
