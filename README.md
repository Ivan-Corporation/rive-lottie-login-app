# 🎨 Animated Login Form — Rive + Lottie Edition

A beautifully animated login interface built with **React** and **TypeScript**, integrating both **Rive** and **Lottie** animations.  
This project demonstrates interactive character animations that respond to user actions such as typing, focusing, and submitting — all within a clean, modern, and responsive UI.

---

## 🚀 Features

- **Interactive Animations**
  - Rive-powered character that reacts to input fields
  - Lottie alternative for environments where Lottie is preferred
  - Animated states: `Following`, `Covering`, `Peeking`, `Blinking`, etc.

- **Modern UI / UX**
  - Glassmorphism-inspired card UI with subtle gradients
  - Smooth transitions and micro-interactions
  - Accessible focus states and readable typography
  - Password visibility toggle tied to animation reactions

- **Componentized**
  - `LoginRive` — Rive-based login form
  - `LoginLottie` — Lottie-based login form with identical UX
  - `ComparePage` — switcher + loader to toggle between Rive & Lottie

---

## 🛠️ Tech Stack

- **Framework:** React (TypeScript)  
- **Animations:** Rive (`@rive-app/react-canvas`), Lottie (`@lottielab/lottie-player/react`)  
- **Tooling:** Vite  
- **Styling:** Custom CSS (no Tailwind)  
- **Language:** TypeScript

---

## 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/animated-login.git
cd animated-login
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

Open the URL shown in the terminal (commonly `http://localhost:5173`).

---

## 🧠 Usage & Behavior

- **Switch animations**: Use the top switcher to toggle between Rive and Lottie.  
- **Username**: Typing sets an input variable that makes the character look toward the typed text.  
- **Password**: Focusing on the password field triggers a "cover eyes" behavior; toggling "Show" will change to a "peek" behavior.  
- **Submit**: Pressing the login button triggers the success or failure animation (the sample checks for the password `teddy`).  
- **Loader**: Switching animation types displays a short loader with a smooth fade.

---

## 🧩 Project Structure

```
src/
├── components/
│   ├── LoginRive.tsx
│   ├── LoginLottie.tsx
│   └── ComparePage.tsx
├── styles/
│   └── styles.css
├── main.tsx
├── App.tsx
└── public/
    ├── login-teddy.riv
    └── assets/
```

---

## 🔧 Configuration

- **Rive**: Place your `.riv` file in `/public` and update the `useRive` `src` path in `LoginRive.tsx`.
- **Lottie**: Use a hosted URL or a local JSON under `/public` and update `src` in `LoginLottie.tsx`.
- **Interactivity**: Interactive Lottie files exported from LottieLab include `interactivity` data (states and inputs). Control them with:
  ```ts
  animationRef.current.interactivity.goToState('StateName', { duration: 0.1 });
  animationRef.current.interactivity.inputs.set('name_length', value);
  ```

---

## 🧪 Testing & Manual Checks

Manual checklist:
- Typing in username causes the character to look toward the input.
- Focusing password triggers hands/cover animation.
- Toggling "Show" changes character reaction.
- Submit triggers success (password `teddy`) or failure animation.
- Switching between Rive and Lottie shows the loader and retains form state.

Run tests (if available):

```bash
npm run test
```

---

## 💡 Troubleshooting

- **Lottie looks static**: Open the `.json` and search for `"interactivity"` or `"states"`. If absent, the file is not interactive.
- **Rive inputs not working**: Ensure state machine and input names match exactly those in the Rive file.
- **Assets not loading**: Place files in `/public` or serve via CDN and use correct paths.



---

## 🪪 License

MIT License — see `LICENSE` file for details.

---

## 🙏 Acknowledgments

- [Rive](https://rive.app/) — realtime animation tools  
- [Lottie](https://airbnb.design/lottie/) — lightweight animation format  
- Vite and the open-source community

