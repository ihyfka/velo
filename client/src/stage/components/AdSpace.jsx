import { useEffect, useRef } from "react";
import article from "../article/article-styles.module.css";
import dash from "../dash-styles.module.css";

const AdComponent = ({ mobile = false }) => {
  const adsRef = useRef(null);
  useEffect(() => {
    const el = adsRef.current;
    if (!el) return;
    if (!el.getAttribute("data-adsbygoogle-status")) {
      try {
        (adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.log(e);
      }
    }
  }, []);

  return (
    <>
      {mobile ? (
        <ins
          ref={adsRef}
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-format="fluid"
          data-ad-layout-key="-fk+6d-1t-e0+w0"
          data-ad-client="ca-pub-2251199077021789"
          data-ad-slot="6428443056"
        ></ins>
      ) : (
        <ins
          ref={adsRef}
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client="ca-pub-2251199077021789"
          data-ad-slot="1100094752"
          data-ad-format="auto"
          data-full-width-responsive="true"
        ></ins>
      )}
    </>
  );
};

export const MobileAd = () => {
  return (
    <div className={article["m-ad"]}>
      {/* <AdComponent mobile={true} /> */}
    </div>
  );
};
export const AdSpace = () => {
  return (
    <div className={dash["ad-block"]}>
      {/* <AdComponent mobile={false} /> */}
    </div>
  );
};
