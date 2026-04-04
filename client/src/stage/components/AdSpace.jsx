import { useEffect } from "react";
import article from "../article/article-styles.module.css";
import dash from "../dash-styles.module.css";

const AdComponent = () => {
  // useEffect(() => {
  //   const script = document.createElement("script");
  //   script.src = import.meta.env.VITE_AD_URL;
  //   script.async = true;
  //   script.setAttribute("data-cfasync", "false");

  //   document.head.appendChild(script);

  //   return () => {
  //     document.head.removeChild(script);
  //   };
  // }, []);
  // return <div id="container-13b7ac1ba2465960cf456c7461c014d7"></div>;
};

export const MobileAd = () => {
  return <div className={article["m-ad"]}>{AdComponent()}</div>;
};
export const AdSpace = () => {
  return <div className={dash["ad-block"]}>{AdComponent()}</div>;
};
