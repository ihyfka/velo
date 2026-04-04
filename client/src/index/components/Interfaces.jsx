import index from "../index-styles.module.css";
import { GoogleLoginBtn, AppleLoginBtn, EmailLoginBtn } from "./Buttons";

export const SignUpView = ({ switchViewToSignIn, switchToEmailSignUp }) => {
  return (
    <>
      <div className={index["view-section"]}>
        <h2>Get started.</h2>
        <div className={index["auth-buttons"]}>
          <GoogleLoginBtn label={"Sign up with Google"} />
          <AppleLoginBtn label={"Sign up with Apple"} />
          <EmailLoginBtn
            onClick={switchToEmailSignUp}
            label={"Sign up with email"}
          />
        </div>
        <div className={index["modal-footer"]}>
          Already have an account?{" "}
          <span
            className={index["rel-link"]}
            onClick={switchViewToSignIn}
          >
            Sign in
          </span>
        </div>
        <div className={index["disclaimer"]}>
          By clicking "Sign up", you accept Velo.'s <a href="#">Terms</a> and{" "}
          <a href="#">Privacy Policy</a>.
        </div>
      </div>
    </>
  );
};

export const SignInView = ({
  switchViewToSignUp,
  switchToEmailSignIn,
  switchViewToForgotEmail,
}) => {
  return (
    <>
      <div className={index["view-section"]}>
        <h2>Welcome back.</h2>
        <div className={index["auth-buttons"]}>
          <GoogleLoginBtn label={"Sign in with Google"} />
          <AppleLoginBtn label={"Sign in with Apple"} />
          <EmailLoginBtn
            onClick={switchToEmailSignIn}
            label={"Sign in with email"}
          />
        </div>
        <div className={index["modal-footer"]}>
          No account?{" "}
          <span
            className={index["rel-link"]}
            onClick={switchViewToSignUp}
          >
            Create one
          </span>
          <br />
          <span
            className={index["link-gray"]}
            onClick={switchViewToForgotEmail}
          >
            Forgot email or trouble signing in?
          </span>
        </div>
      </div>
    </>
  );
};

export const ForgotEmailView = ({ switchViewToSignIn }) => {
  return (
    <div className={index["view-section"]}>
      <h2>Forgot your email?</h2>
      <p className={index["forgot-p"]}>
        Enter your email to reset your account.
      </p>
      <div className={index["input-div"]}>
        <input
          type="email"
          className={index["form-input"]}
          placeholder="your@email.com"
        />
      </div>
      <div className={index["auth-buttons"]}>
        <button className={`${index["btn"]} ${index["reset-btn"]}`}>
          <span>Send reset link</span>
        </button>
      </div>
      <div className={index["modal-footer"]}>
        <span className={index["rel-link"]} onClick={switchViewToSignIn}>
          Back to Sign In
        </span>
      </div>
    </div>
  );
};
