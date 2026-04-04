import load from "./load-styles.module.css";
import shimmer from "./shimmer-styles.module.css";
import { useState, useLayoutEffect } from "react";

export const Load = () => {
  return (
    <>
      <div className={load.overlay}>
        <div className={load.loader}></div>
      </div>
    </>
  );
};

export const Dots = () => {
  return (
    <>
      <div className={load.cover}>
        <div className={load.loader}></div>
      </div>
    </>
  );
};

export const ShimmerArticle = ({ itemHeight = 175 }) => {
  const [itemCount, setItemCount] = useState(0);
  useLayoutEffect(() => {
    const count = Math.ceil(window.innerHeight / itemHeight);
    setItemCount(count);
  }, [itemHeight]);

  return (
    <div className={shimmer.overflow}>
      {Array.from({ length: itemCount }).map((_, index) => (
        <div
          key={index}
          style={{ height: itemHeight }}
          className={shimmer.card}
        >
          <div className={shimmer.author}></div>
          <div className={shimmer.split}>
            <div className={shimmer.text}>
              <div className={shimmer.main}></div>
              <div className={shimmer.sub}></div>
              <div className={shimmer.popular}></div>
            </div>
            <div className={shimmer.img}></div>
          </div>
        </div>
      ))}
    </div>
  );
};
