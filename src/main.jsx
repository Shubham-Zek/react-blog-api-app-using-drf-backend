import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
// import "./index.css";`
import 'bootstrap/dist/css/bootstrap.min.css';
import { RouterProvider } from "react-router-dom";
import { myRoutes } from "./routes/routing";
import AuthContextProvider from "./context/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  // <App />
  <AuthContextProvider>
    <RouterProvider router={myRoutes} />
  </AuthContextProvider>,
  // </StrictMode>
);
