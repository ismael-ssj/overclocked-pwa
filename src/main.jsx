import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/press-start-2p";
import "@fontsource/chakra-petch/400.css";
import "@fontsource/chakra-petch/600.css";
import "@fontsource/chakra-petch/700.css";
import "./index.css";
import App from "./App";
import { registerServiceWorker } from "./registerServiceWorker";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

registerServiceWorker({
  onUpdate: (registration) => {
    window.dispatchEvent(
      new CustomEvent("sw-update-available", { detail: registration })
    );
  },
});
