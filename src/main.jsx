import React from "react";
import ReactDOM from "react-dom/client";
import "./storage-shim.js";
import FridgeRecipeApp from "./FridgeRecipeApp.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <FridgeRecipeApp />
  </React.StrictMode>
);
