import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";

const root = document.getElementById("root");
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>;

// Reuse the prerendered HTML only when it was built for exactly this address.
if (root.dataset.path === decodeURIComponent(location.pathname) && !location.search) hydrateRoot(root, app);
else {
  root.textContent = "";
  createRoot(root).render(app);
}
