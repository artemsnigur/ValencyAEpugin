import React from "react";
import ReactDOM from "react-dom/client";
import { initBolt } from "../lib/utils/bolt";
import "../index.scss";
import { App } from "./main";
import { applyStoredTheme } from "./components/themeStore";

// Applied before render, so the stylesheet defaults never flash before the
// user's theme lands.
applyStoredTheme();

initBolt();

ReactDOM.createRoot(document.getElementById("app") as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
