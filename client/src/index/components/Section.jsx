import index from "../index-styles.module.css";
export const LandingSection = ({ openSignUp }) => {
  return (
    <div className={index["hero-section"]}>
      <p className={index.tagline}>
        For Hobbyists &bull; Students &bull; Writers
      </p>

      <h1 className={index.headline}>
        Your brain produces 40,000 thoughts a day.
        <br />
        <span className={index["headline-sub"]}>
          The good ones are worth keeping.
        </span>
      </h1>

      <div className={index.quote}>
        "We write our stories so you can see fragments of yours."
      </div>

      <div className={index["micro-cta"]}>
        <button onClick={openSignUp} className={index["btn-primary"]}>
          Start Writing
        </button>
      </div>
    </div>
  );
};
