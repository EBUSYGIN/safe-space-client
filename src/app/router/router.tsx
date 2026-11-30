import { HomePage } from "@/pages";
import { createBrowserRouter } from "react-router";
import { AppLayout } from "../layout/AppLayout/AppLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/", // Home
        element: <HomePage />,
      },
      {
        path: "/calendar", //Calendar
        element: <div>Календарь</div>,
      },
      {
        path: "/archive",
        element: <div>Архив</div>,
      },
      {
        path: "/settings",
        element: <div>Настройки</div>,
      },
    ],
  },
]);
