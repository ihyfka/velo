import index from "../index-styles.module.css";
export const LandingNav = ({ openSignIn }) => {
  return (
    <div className={index.nav}>
      <div className={index["site-name"]}>
        <img
          src="/data-driven-high-resolution-logo-transparent.png"
          alt="site_logo"
        />
      </div>
      <div className={index["nav-cta"]}>
        <button onClick={openSignIn}>Sign In</button>
      </div>
    </div>
  );
};
