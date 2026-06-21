import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "./router.jsx";
import { RentalProvider } from "./context/RentalContext.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider>
      <RentalProvider>
        <App />
      </RentalProvider>
    </RouterProvider>
  </React.StrictMode>
);
