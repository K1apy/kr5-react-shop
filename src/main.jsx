import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import ShopProvider from "./context/ShopProvider";
import App from "./App";
import "./index.css";
import "./styles/responsive.css";
import "./App.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <ShopProvider>
        <App />
      </ShopProvider>
    </HashRouter>
  </StrictMode>,
);
