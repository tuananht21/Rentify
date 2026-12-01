import { createBrowserRouter } from "react-router-dom";
import GuestLayout from "../components/layouts/guest/GuestLayout";
import Home from "../pages/guest/Home";
import Logout from "../pages/guest/Logout";
import Register from "../pages/guest/auth/Register";
import Login from "../pages/guest/auth/Login";
import ProtectedRouter from "./ProtectedRouter";
import GuestRouter from "./GuestRouter";
import ProtectedLayout from "../components/layouts/protected/ProtectedLayout";
import Contact from "../pages/guest/Contact";
import About from "../pages/guest/About";
import Forbidden from "../pages/guest/Forbidden";
import NotFound from "../pages/guest/NotFound";
import PrivateRouter from "./PrivateRouter";
import PrivateLayout from "../components/layouts/private/PrivateLayout";
import DashboardAdmin from "../pages/private/DashboardAdmin";

const router = createBrowserRouter([
  {
    element: <GuestLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/gioi-thieu",
        element: <About />,
      },
      {
        path: "/lien-he",
        element: <Contact />,
      },

      {
        element: <GuestRouter />,
        children: [
          {
            path: "/login",
            element: <Login />,
          },
          {
            path: "/register",
            element: <Register />,
          },
        ],
      },
      {
        path: "/logout",
        element: <Logout />,
      },
    ],
  },
  {
    element: <ProtectedRouter />,
    children: [
      {
        element: <ProtectedLayout />,
        children: [{}],
      },
    ],
  },
  {
    element: <PrivateRouter />,
    children: [
      {
        element: <PrivateLayout />,
        children: [
          {
            path: "/admin/dashboard",
            element: <DashboardAdmin />,
          },
        ],
      },
    ],
  },
  {
    path: "/forbiden",
    element: <Forbidden />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
