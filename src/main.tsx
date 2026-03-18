import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css"; // load Tailwind + global CSS

// Get root element
const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Failed to find root element");
}

// Create and render React app
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);