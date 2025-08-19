import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css"; // you can keep it empty or remove styles; not required for this example
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
