import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import { CertProvider } from "./context/CertContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <CertProvider>
      <App />
    </CertProvider>
  </AuthProvider>
);