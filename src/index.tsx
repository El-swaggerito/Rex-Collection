import './index.css';
import React from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import { App } from "./App";
createRoot(document.getElementById("root")!).render(
  <React.Fragment>
    <Analytics />
    <App />
  </React.Fragment>
);
