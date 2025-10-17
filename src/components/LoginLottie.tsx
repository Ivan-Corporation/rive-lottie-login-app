import {
  useRef,
  useState,
  useEffect,
  type ChangeEvent,
  type SyntheticEvent,
} from "react";
import Lottie from "@lottielab/lottie-player/react";

interface LoginLottieProps {
  userValue: string;
  passValue: string;
  onUserChange: (value: string) => void;
  onPassChange: (value: string) => void;
  onSubmit: (e: SyntheticEvent) => void;
  loginButtonText: string;
}

const LoginLottie = ({
  userValue,
  passValue,
  onUserChange,
  onPassChange,
  onSubmit,
  loginButtonText,
}: LoginLottieProps) => {
  const animationRef = useRef<any>(null);
  const [showPassword, setShowPassword] = useState(false);

  const switchState = (state: string) => {
    animationRef.current?.interactivity?.goToState(state, { duration: 0.1 });
  };

  const handleUserNameFocus = () => switchState("Following");
  const handlePasswordFocus = () =>
    switchState(showPassword ? "Peeking" : "Covering");
  const handleBlur = () => switchState("Blinking");

  useEffect(() => {
    animationRef.current?.interactivity?.inputs.set(
      "name_length",
      Math.min(userValue.length / 32, 1)
    );
  }, [userValue]);

  useEffect(() => {
    switchState(showPassword ? "Peeking" : "Covering");
  }, [showPassword]);

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    onSubmit(e);
    switchState("Blinking");
  };

  return (
    <div className="login-form-wrapper">
      <div className="lottie-wrapper">
        <Lottie
          ref={animationRef}
          src="https://cdn.lottielab.com/l/CvhgB3ExbfUqUH.json"
          className="lottie-container"
        />
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="login-form">
          <label>
            <input
              type="text"
              className="form-input"
              name="username"
              placeholder="Username"
              value={userValue}
              onFocus={handleUserNameFocus}
              onBlur={handleBlur}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                onUserChange(e.target.value)
              }
            />
          </label>

          <label>
            <div className="password-header">
              <span className="password-label">Password</span>
              <label className="show-password">
                <input
                  style={{height:'100%'}}
                  type="checkbox"
                  checked={showPassword}
                  onChange={() => setShowPassword(!showPassword)}
                />
                Show
              </label>
            </div>
            <input
              type={showPassword ? "text" : "password"}
              className="form-input"
              name="password"
              placeholder="Password (shh.. it's 'teddy')"
              value={passValue}
              onFocus={handlePasswordFocus}
              onBlur={handleBlur}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                onPassChange(e.target.value)
              }
            />
          </label>

          <button type="submit" className="login-btn">
            {loginButtonText}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginLottie;
