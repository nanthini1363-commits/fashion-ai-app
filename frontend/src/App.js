import React from "react";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1a1a1a",
              color: "#f0ece4",
              border: "1px solid rgba(255,255,255,0.08)",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.88rem",
              borderRadius: "12px",
            },
            success: {
              iconTheme: { primary: "#c9a84c", secondary: "#0a0a0a" },
            },
            error: {
              iconTheme: { primary: "#e05555", secondary: "#0a0a0a" },
            },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}
