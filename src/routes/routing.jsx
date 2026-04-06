import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import SignUpPage from "../pages/SignUpPage";
import App from "../App";
import HomePage from "../pages/HomePage";
import DashBoardPage from "../pages/DashBoardPage";
import PageNotFound from "../pages/PageNotFound";
import CreateBlogPage from "../pages/CreateBlogPage";
import EditModal from "../components/EditModal";
import DetailBlogPage from "../pages/DetailBlogPage";

export const myRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/signup",
        element: <SignUpPage />,
      },
      {
        path: "/dashboard",
        element: <DashBoardPage />,
      },
      {
        path: "/blog/:id",
        element: <DetailBlogPage />,
      },
      {
        path: "/blog/create",
        element: <CreateBlogPage />,
      },
      {
        path: "/blog/edit/:id",
        element: <EditModal />,
      },
      {
        path: "*",
        element: <PageNotFound />,
      },

    ],
  },
]);
