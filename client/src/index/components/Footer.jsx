import index from "../index-styles.module.css";
export const LandingFooter = () => {
  return (
    <div className={index.footer}>
      <div className={index["footer-container"]}>
        <div className={index["footer-grid"]}>
          <div className={index["footer-brand"]}>
            <img
              src="/data-driven-high-resolution-color-logo.png"
              alt="site_logo"
            />
            <p>
              A creative space for real life.
              <br />
              <span>by ihyfka.</span>
            </p>
          </div>
          <div className={index["footer-col"]}>
            <h5>Quick Links</h5>
            <ul>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Terms</a>
              </li>
              <li>
                <a href="#">Privacy</a>
              </li>
            </ul>
          </div>
          <div className={index["footer-col"]}>
            <h5>Social</h5>
            <ul>
              <li>
                <a href="#">Twitter / X</a>
              </li>
              <li>
                <a href="#">LinkedIn</a>
              </li>
              <li>
                <a href="#">GitHub</a>
              </li>
            </ul>
          </div>
          <div className={index["footer-col"]}>
            <h5>Reach Out</h5>
            <ul>
              <li>
                <a href="#">Dev</a> {/* portfolio */}
              </li>
              <li>
                <a href="mailto:on.velo.help@gmail.com">Support</a>
              </li>
            </ul>
          </div>
        </div>
        <div className={index["copyright"]}>
          &#169; 2026 Velo. All rights reserved.
        </div>
      </div>
    </div>
  );
};
