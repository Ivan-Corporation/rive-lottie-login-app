import { useState, type SyntheticEvent } from "react";
import LoginRive from "./LoginRive";
import LoginLottie from "./LoginLottie";

const LOGIN_PASSWORD = "teddy";
const LOGIN_TEXT = "Login";

type AnimationType = "rive" | "lottie";

const ComparePage = () => {
  const [userValue, setUserValue] = useState("");
  const [passValue, setPassValue] = useState("");
  const [loginButtonText, setLoginButtonText] = useState(LOGIN_TEXT);
  const [animationType, setAnimationType] = useState<AnimationType>("rive");
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    setLoginButtonText("Checking...");
    setTimeout(() => {
      setLoginButtonText(LOGIN_TEXT);
      if (passValue === LOGIN_PASSWORD) {
        console.log("✅ Login successful!");
      } else {
        console.log("❌ Login failed!");
      }
    }, 1500);
  };

  const handleSwitch = (type: AnimationType) => {
    if (animationType === type) return;
    setIsLoading(true);
    setTimeout(() => {
      setAnimationType(type);
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="login-form-component-root">
      <div className="animation-switcher">
        <button
          className={`switcher-btn ${animationType === "rive" ? "active" : ""}`}
          onClick={() => handleSwitch("rive")}
        >
          Rive
        </button>
        <button
          className={`switcher-btn ${animationType === "lottie" ? "active" : ""}`}
          onClick={() => handleSwitch("lottie")}
        >
          Lottie
        </button>
      </div>

      {isLoading ? (
        <div className="loader-overlay">
          <div className="spinner" />
        </div>
      ) : (
        <div className="animation-container fade-in">
          {animationType === "rive" ? (
            <LoginRive
              userValue={userValue}
              passValue={passValue}
              onUserChange={setUserValue}
              onPassChange={setPassValue}
              onSubmit={onSubmit}
              loginButtonText={loginButtonText}
            />
          ) : (
            <LoginLottie
              userValue={userValue}
              passValue={passValue}
              onUserChange={setUserValue}
              onPassChange={setPassValue}
              onSubmit={onSubmit}
              loginButtonText={loginButtonText}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default ComparePage;
