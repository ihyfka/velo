import { useState, useEffect } from "react";
import {
  useNavigate,
  Navigate,
  useLocation,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";
import index from "../index-styles.module.css";
import { CloseBtn } from "../components/Buttons";
import { Landing } from "../components/Landing";
import { Dots } from "@/load/Loading";
import {
  SignUpView,
  SignInView,
  ForgotEmailView,
} from "../components/Interfaces";
import {
  SignUpWithEmail,
  SignInWithEmail,
  VerifyEmailOTP,
} from "../components/EmailOptions";

const ProtectedRoute = ({ isAllowed, redirectPath = "/signup", children }) => {
  if (!isAllowed) {
    return <Navigate to={redirectPath} replace />;
  }
  return children;
};

export const HomePage = () => {
  const [sharedEmail, setSharedEmail] = useState("");
  const [sharedName, setSharedName] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const paths = [
    "/signup",
    "/signin",
    "/forgot",
    "/signup/email",
    "/signin/email",
    "/user/verify",
    "/loading",
  ];
  const isModalOpen = paths.includes(location.pathname);

  const SignInLayout = () => <Outlet />;
  const SignUpLayout = () => <Outlet />;

  useEffect(() => {
    isModalOpen
      ? (document.body.style.overflow = "")
      : (document.body.style.overflow = "");
    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  return (
    <>
      <div className={index.container}>
        {isModalOpen && (
          <div
            className={index["modal-overlay"]}
            style={{ display: "flex" }}
            onClick={(e) => e.target === e.currentTarget && navigate("/")}
          >
            <div className={index["modal-content"]}>
              <CloseBtn closeModal={() => navigate("/")} />

              <Routes>
                <Route path="/signup" element={<SignUpLayout />}>
                  <Route
                    index
                    element={
                      <SignUpView
                        switchToEmailSignUp={() => navigate("/signup/email")}
                        switchViewToSignIn={() => navigate("/signin")}
                      />
                    }
                  />
                  <Route
                    path="email"
                    element={
                      <SignUpWithEmail
                        signUpOptions={() => navigate("/signup")}
                        showOtpPage={() => navigate("/user/verify")}
                        onSignUpSuccess={(email, fullName) => {
                          setSharedEmail(email);
                          setSharedName(fullName);
                        }}
                      />
                    }
                  />
                </Route>

                <Route path="/signin" element={<SignInLayout />}>
                  <Route
                    index
                    element={
                      <SignInView
                        switchViewToSignUp={() => navigate("/signup")}
                        switchToEmailSignIn={() => navigate("/signin/email")}
                        switchViewToForgotEmail={() => navigate("/forgot")}
                      />
                    }
                  />
                  <Route
                    path="email"
                    element={
                      <SignInWithEmail
                        signInOptions={() => navigate("/signin")}
                        showOtpPage={() => navigate("/user/verify")}
                        onSignInSuccess={(email) => {
                          setSharedEmail(email);
                        }}
                      />
                    }
                  />
                </Route>

                <Route
                  path="/forgot"
                  element={
                    <ForgotEmailView
                      switchViewToSignIn={() => navigate("/signin")}
                    />
                  }
                />

                <Route
                  path="/user/verify"
                  element={
                    <ProtectedRoute
                      isAllowed={!!sharedEmail}
                      redirectPath="/signup"
                    >
                      <VerifyEmailOTP
                        emailToVerify={sharedEmail}
                        nameToVerify={sharedName}
                        onSuccess={() => {
                          setIsVerifying(true);
                          navigate("/loading");
                        }}
                        goBack={() => navigate("/signup")}
                      />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/loading"
                  element={
                    <ProtectedRoute
                      isAllowed={isVerifying}
                      redirectPath="/signup"
                    >
                      <Dots />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </div>
          </div>
        )}

        <Landing
          openSignIn={() => navigate("/signin")}
          openSignUp={() => navigate("/signup")}
        />
      </div>
    </>
  );
};
