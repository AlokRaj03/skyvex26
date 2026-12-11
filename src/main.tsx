import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import ParticipantGuide from "./ParticipantGuide";
import "./styles.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Missing #root element.");
}

const isParticipantGuide = /(?:^|\/)participant-guide(?:\/|$)/.test(window.location.pathname);
const root = createRoot(rootElement);
root.render(
  <StrictMode>
    {isParticipantGuide ? <ParticipantGuide /> : <App />}
  </StrictMode>,
);
