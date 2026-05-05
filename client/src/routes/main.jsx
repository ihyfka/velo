import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../assets/styles/index.css";
import App from "./App.jsx";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "../config/queryClient.js";
import { BrowserRouter } from "react-router-dom";
import { ScrollToTop } from "../utils/ScrollReset.jsx";
import { AuthProvider } from "../context/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ScrollToTop />
        <AuthProvider>
            <App />
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
