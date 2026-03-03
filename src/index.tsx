import './index.css';
import React from "react";
import { render } from "react-dom";
import { Analytics } from "@vercel/analytics/react";
import { App } from "./App";
render(
  <React.Fragment>
    <Analytics />
    <App />
  </React.Fragment>,
  document.getElementById("root")
);
