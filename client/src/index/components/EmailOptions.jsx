import { useRef, useState } from "react";
import { base_url } from "@/config/baseUrl.js";
import indexstyle from "../index-styles.module.css";

export const SignUpWithEmail = ({
  onSignUpSuccess,
  showOtpPage,
  signUpOptions,
}) => {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState(null);
  const [isLoadingVerify, setLoadingVerify] = useState(false);

  const validateEmail = (value) =>
    /^[a-z0-9.-]+@[a-z0-9]+\.[a-z]{2,}$/.test(value);

  const sendotp = async (email, fullName) => {
    setLoadingVerify(true);

    try {
      const res = await fetch(`${base_url}/server/auth/onboarding`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, fullName }),
      });
      if (!res.ok) {
        setLoadingVerify(false);
        throw new Error("Something bad occured");
      } else {
        const data = await res.json();
        if (data.success) {
          onSignUpSuccess(email, fullName);
          showOtpPage();
        } else {
          setError("Failed to send otp. Try again in a bit.");
        }
      }
    } catch (err) {
      console.error("Error sending otp", err);
      setError("An error occurred. Try again.");
    } finally {
      setLoadingVerify(false);
    }
  };

  const handleSignup = () => {
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) return setError("Name cannot be empty");
    if (!trimmedEmail) return setError("email cannot be empty");
    if (!validateEmail(trimmedEmail))
      return setError("Please enter a valid email address");

    setError(null);
    sendotp(trimmedEmail, trimmedName);
  };

  return (
    <div className={indexstyle["view-section"]}>
      <h2>Sign up with email.</h2>
      <p className={indexstyle.subtitle}>
        Enter your email address to create an account.
      </p>

      <div className={indexstyle["input-div"]}>
        <span>Enter your name</span>
        <input
          type="text"
          maxLength="35"
          value={fullName}
          onChange={(e) =>
            setFullName(
              e.target.value
                .replace(/[^a-zA-Z ]/g, "")
                .replace(/^ /g, "")
                .replace(/ {2,}/g, " "),
            )
          }
          className={`${indexstyle["form-input"]} ${indexstyle["form-input-un"]}`}
          placeholder="John Doe"
          aria-required
        />

        <span>Email</span>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={indexstyle["form-input"]}
          placeholder="example@email.com"
          aria-required
        />
        {error && <p className={indexstyle["error-text"]}>{error}</p>}
      </div>

      <div className={indexstyle["auth-buttons"]}>
        <button
          onClick={handleSignup}
          disabled={isLoadingVerify}
          className={`${indexstyle["btn"]} ${indexstyle["reset-btn"]}`}
        >
          <span>{isLoadingVerify ? "Sending..." : "Continue"}</span>
        </button>
      </div>

      <div className={indexstyle["modal-footer"]}>
        <span className={indexstyle["rel-link"]} onClick={signUpOptions}>
          Back
        </span>
      </div>
    </div>
  );
};

export const SignInWithEmail = ({
  onSignInSuccess,
  showOtpPage,
  signInOptions,
}) => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(null);
  const [isLoadingVerify, setLoadingVerify] = useState(false);

  const validateEmail = (value) =>
    /^[a-z0-9.-]+@[a-z0-9]+\.[a-z]{2,}$/.test(value);

  const sendEmail = async (email) => {
    setLoadingVerify(true);

    try {
      const res = await fetch(`${base_url}/server/auth/sign-in/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const error = new Error("Something bad occurred.");
        error.status = res.status;
        throw error;
      } else {
        const data = await res.json();
        if (data.success) {
          onSignInSuccess(email);
          showOtpPage();
        } else {
          setError("Failed to send otp. Try again in a bit.");
        }
      }
    } catch (err) {
      if (err.status === 404) {
        setError("No user found. Please sign up first.");
      } else if (err.status === 429) {
        setError("Too many tries. Wait a bit.");
      } else {
        setError("An error occurred. Try again.");
      }
    } finally {
      setLoadingVerify(false);
    }
  };

  const handleSignin = () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return setError("email cannot be empty");
    if (!validateEmail(trimmedEmail))
      return setError("Please enter a valid email address");
    setError(null);
    sendEmail(trimmedEmail);
  };

  return (
    <>
      <div className={indexstyle["view-section"]}>
        <h2>Sign in with email.</h2>
        <p className={indexstyle.subtitle}>
          Enter the email address associated with your account.
        </p>

        <div className={indexstyle["input-div"]}>
          <input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            className={indexstyle["form-input"]}
            placeholder="example@email.com"
            aria-required
          />
          {error && <p className={indexstyle["error-text"]}>{error}</p>}
        </div>

        <div className={indexstyle["auth-buttons"]}>
          <button
            onClick={handleSignin}
            disabled={isLoadingVerify}
            className={`${indexstyle["btn"]} ${indexstyle["reset-btn"]}`}
          >
            <span>{isLoadingVerify ? "Sending..." : "Continue"}</span>
          </button>
        </div>

        <div className={indexstyle["modal-footer"]}>
          <span className={indexstyle["rel-link"]} onClick={signInOptions}>
            Back
          </span>
        </div>
      </div>
    </>
  );
};

export const VerifyEmailOTP = ({
  emailToVerify,
  nameToVerify,
  onSuccess,
  goBack,
}) => {
  const [isLoadingVerify, setLoadingVerify] = useState(false);
  const [error, setError] = useState(null);
  const [values, setValues] = useState(Array(6).fill(""));
  const inputRefs = useRef([]);

  const handleChange = (index, e) => {
    const nextValue = e.target.value;
    if (/^[0-9]?$/.test(nextValue)) {
      const newValues = [...values];
      newValues[index] = nextValue;
      setValues(newValues);
      if (nextValue !== "" && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    } else return;
  };

  const keyDownHandle = (index, e) => {
    if (e.key === "Backspace" && !values[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const verifyotp = async () => {
    setLoadingVerify(true);
    const token = values.join("");
    if (!/^\d{6}$/.test(token)) return setLoadingVerify(false);

    try {
      const res = await fetch(`${base_url}/server/auth/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: emailToVerify,
          userOtpInput: token,
          fullName: nameToVerify,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setLoadingVerify(false);
        const error = new Error(data.message);
        error.status = res.status;
        throw error;
      } else {
        onSuccess();
      }
    } catch (err) {
      if (err.status === 401) {
        setError("Invalid credentials.");
      } else if (err.status === 400) {
        setError("Your session has expired. Please request a new code.");
      } else if (err.status === 500) {
        setError(
          "Something went wrong on our end. Please try again in a moment.",
        );
      } else {
        setError("An error occurred.");
      }
    } finally {
      setLoadingVerify(false);
    }
  };

  return (
    <div className={indexstyle["view-section"]}>
      <h2>Verify OTP.</h2>
      <p className={indexstyle.subtitle}>
        Enter the 6-digit code sent to your email.
      </p>
      <div className={indexstyle["otp-group"]}>
        {values.map((value, index) => (
          <input
            key={index}
            ref={(input) => (inputRefs.current[index] = input)}
            type="text"
            className={indexstyle["otp-input"]}
            maxLength="1"
            pattern={"^[0-9]*$"}
            inputMode="numeric"
            value={value}
            onChange={(e) => {
              handleChange(index, e);
            }}
            onKeyDown={(e) => keyDownHandle(index, e)}
          />
        ))}
      </div>
      {error && (
        <p style={{ marginBottom: "5px" }} className={indexstyle["error-text"]}>
          {error}
        </p>
      )}
      <div className={indexstyle["auth-buttons"]}>
        <button
          className={`${indexstyle.btn} ${indexstyle["reset-btn"]}`}
          onClick={verifyotp}
          disabled={values.includes("") || isLoadingVerify}
        >
          <span>{isLoadingVerify ? "Verifying..." : "Verify"}</span>
        </button>
      </div>
      <div className={indexstyle["modal-footer"]}>
        <p
          className={indexstyle["link-gray"]}
          style={{ marginTop: "0", textDecoration: "none", cursor: "none" }}
        >
          Didn't receive it?{" "}
          <span className={indexstyle["rel-link"]}>Resend</span>
        </p>
        <p
          className={`${indexstyle["rel-link"]} ${indexstyle["otp-rel-link"]}`}
          onClick={goBack}
        >
          Back
        </p>
      </div>
    </div>
  );
};
