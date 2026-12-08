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
import UsersAdmin from "../pages/private/UsersAdmin";
import CategoriesAdmin from "../pages/private/CategoriesAdmin";
import RoomsAdmin from "../pages/private/RoomsAdmin";
import ReportsAdmin from "../pages/private/ReportsAdmin";
import ForgotPassword from "../pages/guest/auth/ForgotPassword";
import Rooms from "../pages/guest/Rooms";
import Profile from "../pages/protected/Profile";
import Favorites from "../pages/protected/Favorites";
import Bookings from "../pages/protected/Bookings";
import Chat from "../pages/protected/Chat";
import Notifications from "../pages/protected/Notifications";
import MyRooms from "../pages/protected/landlord/MyRooms";
import LandlordBookings from "../pages/protected/landlord/LandlordBookings";

const router = createBrowserRouter([
  {
    element: <GuestLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/phong-tro",
        element: <Rooms />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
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
          {
            path: '/forgot-password',
            element: <ForgotPassword />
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
        children: [
          {
            path: "/profile",
            element: <Profile />,
          },
          {
            path: "/favorites",
            element: <Favorites />,
          },
          {
            path: "/bookings",
            element: <Bookings />,
          },
          {
            path: "/chat",
            element: <Chat />,
          },
          {
            path: "/notifications",
            element: <Notifications />,
          },
          {
            path: "/landlord/rooms",
            element: <MyRooms />,
          },
          {
            path: "/landlord/bookings",
            element: <LandlordBookings />,
          },
        ],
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
          {
            path: "/admin/users",
            element: <UsersAdmin />,
          },
          {
            path: "/admin/categories",
            element: <CategoriesAdmin />,
          },
          {
            path: "/admin/rooms",
            element: <RoomsAdmin />,
          },
          {
            path: "/admin/reports",
            element: <ReportsAdmin />,
          },
        ],
      },
    ],
  },
  {
    path: "/forbidden",
    element: <Forbidden />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router