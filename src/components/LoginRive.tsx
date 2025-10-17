import {
  useRef,
  useState,
  type ChangeEvent,
  type SyntheticEvent,
  useEffect,
} from 'react';
import { useRive, useStateMachineInput } from '@rive-app/react-canvas';


interface LoginRiveProps {
  userValue: string;
  passValue: string;
  onUserChange: (value: string) => void;
  onPassChange: (value: string) => void;
  onSubmit: (e: SyntheticEvent) => void;
  loginButtonText: string;
}

const STATE_MACHINE_NAME = 'Login Machine';

const LoginRive = ({
  userValue,
  passValue,
  onUserChange,
  onPassChange,
  onSubmit,
  loginButtonText,
}: LoginRiveProps) => {
  const { rive: riveInstance, RiveComponent } = useRive({
    src: '/login-teddy.riv',
    stateMachines: STATE_MACHINE_NAME,
    autoplay: true,
  });

  const [inputLookMultiplier, setInputLookMultiplier] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const isCheckingInput = useStateMachineInput(
    riveInstance,
    STATE_MACHINE_NAME,
    'isChecking'
  );
  const numLookInput = useStateMachineInput(
    riveInstance,
    STATE_MACHINE_NAME,
    'numLook'
  );
  const trigSuccessInput = useStateMachineInput(
    riveInstance,
    STATE_MACHINE_NAME,
    'trigSuccess'
  );
  const trigFailInput = useStateMachineInput(
    riveInstance,
    STATE_MACHINE_NAME,
    'trigFail'
  );
  const isHandsUpInput = useStateMachineInput(
    riveInstance,
    STATE_MACHINE_NAME,
    'isHandsUp'
  );

  useEffect(() => {
    if (inputRef?.current && !inputLookMultiplier) {
      setInputLookMultiplier(inputRef.current.offsetWidth / 100);
    }
  }, [inputRef, inputLookMultiplier]);

  const onUsernameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newVal = e.target.value;
    onUserChange(newVal);
    if (!isCheckingInput?.value) {
      isCheckingInput!.value = true;
    }
    const numChars = newVal.length;
    if (numLookInput) {
      numLookInput.value = numChars * inputLookMultiplier;
    }
  };

  const onUsernameFocus = () => {
    if (isCheckingInput) {
      isCheckingInput.value = true;
    }
    if (numLookInput && numLookInput.value !== userValue.length * inputLookMultiplier) {
      numLookInput.value = userValue.length * inputLookMultiplier;
    }
  };

  const onUsernameBlur = () => {
    if (isCheckingInput) {
      isCheckingInput.value = false;
    }
  };

  const onPasswordFocus = () => {
    if (isHandsUpInput) {
      isHandsUpInput.value = true;
    }
  };

  const onPasswordBlur = () => {
    if (isHandsUpInput) {
      isHandsUpInput.value = false;
    }
  };

  const handleSubmit = (e: SyntheticEvent) => {
    e.preventDefault();
    onSubmit(e);
    
    setTimeout(() => {
      if (passValue === 'teddy') {
        trigSuccessInput?.fire();
      } else {
        trigFailInput?.fire();
      }
    }, 1500);
  };

  return (
    <div className="login-form-wrapper">
      <div className="rive-wrapper">
        <RiveComponent className="rive-container" />
      </div>
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <label>
            <input
              type="text"
              className="form-username"
              name="username"
              placeholder="Username"
              onFocus={onUsernameFocus}
              value={userValue}
              onChange={onUsernameChange}
              onBlur={onUsernameBlur}
              ref={inputRef}
            />
          </label>
          <label>
            <input
              type="password"
              className="form-pass"
              name="password"
              placeholder="Password (shh.. it's 'teddy')"
              value={passValue}
              onFocus={onPasswordFocus}
              onBlur={onPasswordBlur}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                onPassChange(e.target.value)
              }
            />
          </label>
          <button className="login-btn" type="submit">
            {loginButtonText}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginRive;