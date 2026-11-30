import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import "./index.css";
<<<<<<< HEAD
import { BrowserRouter, createBrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./context/AuthContext.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";
=======
import ScrollToTop from "./components/ScrollToTop.jsx";
>>>>>>> 342ab331daac4b68983998ef44e745426585882c

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
<<<<<<< HEAD
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  </QueryClientProvider>,
);
=======
  <BrowserRouter>
    <StrictMode>
      <ScrollToTop />
      <App />
    </StrictMode>
  </BrowserRouter>,
);
>>>>>>> 342ab331daac4b68983998ef44e745426585882c
