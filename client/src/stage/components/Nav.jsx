import dash from "../dash-styles.module.css";
import img from "@/assets/images/default-avatar.jpg";
import { MenuIcon, NavUtil, PubUtil } from "./NavIcons";
import { useNavigate } from "react-router-dom";

export const Nav = ({
  showSideBar,
  hamburger,
  showUtil = true,
  showPubOption = false,
  edit,
  publish,
  selectPanel,
}) => {
  const navigate = useNavigate();

  return (
    <div className={dash.nav}>
      <div onClick={showSideBar} style={hamburger}>
        <MenuIcon />
      </div>
      <div className={dash["site-name"]}>
        <img
          onClick={() => navigate("/feed")}
          src="/data-driven-high-resolution-logo-transparent.png"
          alt="site_logo"
        />
      </div>

      {showUtil && <NavUtil />}
      {showPubOption && (
        <PubUtil edit={edit} selectPanel={selectPanel} publish={publish} />
      )}

      <div
        onClick={() => {
          navigate("/profile");
        }}
        className={dash.pfp}
        title="profile"
      >
        <img src={img} alt="profile-img" />
      </div>
    </div>
  );
};
