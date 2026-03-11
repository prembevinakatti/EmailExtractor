import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="76238351539-4imdvpir0lto20dvl3lpbcqe5k5vi7jn.apps.googleusercontent.com">
      <App />
    </GoogleOAuthProvider>{" "}
  </StrictMode>,
);
