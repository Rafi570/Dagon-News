import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../pages/Home";
import CategoryNews from "../pages/CategoryNews";
import Login from "../pages/Login";
import AuthLayout from "../Layout/AuthLayout";
import Register from "../pages/Register";
import NewsDetails from "../pages/NewsDetails";
import PrivateRoute from "../provider/PrivateRoute";
import Loading from "../pages/Loading";
import About from "../Components/About";
import Car from "../Components/Car";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      {
        path: "/about",
        element: <About></About>,
      },
      {
        path: "/career",
        element: <Car></Car>,
      },
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "/category/:id",
        loader: () => fetch("/news.json"),
        hydrateFallbackElement:<Loading></Loading>,
        element: <CategoryNews></CategoryNews>,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Login></Login>
      },
      {
        path: "/auth/register",
        element: <Register></Register>
      },
    ],
  },
    {
    path: "/*",
    element: <h2>Error404</h2>,
  },
  {
    path: "/news-details/:id",
    loader: () => fetch("/news.json"),
    hydrateFallbackElement:<Loading></Loading>,
    element:<PrivateRoute><NewsDetails></NewsDetails></PrivateRoute>
  }
]);
