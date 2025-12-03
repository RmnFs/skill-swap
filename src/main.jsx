import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import router from "./routes/router.jsx";
import AuthProvider from "./context/AuthContext.jsx";
import { Toaster } from "react-hot-toast";

import AOS from "aos";
import "aos/dist/aos.css";

AOS.init({
  offset: 100, // how far before element fades in
  duration: 800, // animation speed
  easing: "ease-in-out",
  once: true, // only animate once per element
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
      <Toaster position="top-center" />
    </AuthProvider>
  </StrictMode>
);




