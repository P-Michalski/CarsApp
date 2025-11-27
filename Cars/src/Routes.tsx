import {
  createBrowserRouter,
  Navigate,
  type RouteObject,
} from "react-router-dom";
import App from "@/App";
import { CarList } from "./components/CarList";
import { CarDetails } from "./components/CarDetails";
import { AddCar } from "./components/AddCar";
import { NotFound } from "./components/NotFound";
import { Home } from "./components/Home";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "cars", element: <CarList /> },
      { path: "cars/:id", element: <CarDetails /> },
      { path: "add", element: <AddCar /> },
      { path: "not-found", element: <NotFound /> },
      { path: "*", element: <Navigate replace to="/not-found" /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
