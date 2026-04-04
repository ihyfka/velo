import dash from "../dash-styles.module.css";
import img from "@/assets/images/IMG_20230419_114440_812_167.jpg";
import { MenuIcon, NavUtil, PubUtil } from "./NavIcons";
import { useNavigate } from "react-router-dom";

export const Nav = ({
  showSideBar,
  styles,
  showUtil = true,
  showPubOption = false,
  edit,
  // preview,
  // publish,
  selectPanel,
}) => {
  const navigate = useNavigate();

  return (
    <div className={dash.nav}>
      <div onClick={showSideBar} style={styles}>
        <MenuIcon />
      </div>
      <div className={dash["site-name"]}>
        <img
          src="/data-driven-high-resolution-logo-transparent.png"
          alt="site_logo"
        />
      </div>

      {showUtil && <NavUtil />}
      {showPubOption && (
        <PubUtil
          edit={edit}
          selectPanel={selectPanel}
        />
      )}

      <div
        onClick={() => {
          navigate("/me/profile")
        }}
        className={dash.pfp}
        title="profile"
      >
        <img src={img} alt="profile-img" />
      </div>
    </div>
  );
};
