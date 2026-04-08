import { useEffect } from "react";
import article from "../article/article-styles.module.css";
import dash from "../dash-styles.module.css";

const AdComponent = () => {
  // ad placement
};

export const MobileAd = () => {
  return <div className={article["m-ad"]}>{AdComponent()}</div>;
};
export const AdSpace = () => {
  return <div className={dash["ad-block"]}>{AdComponent()}</div>;
};
