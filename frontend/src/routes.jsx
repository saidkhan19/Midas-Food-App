import RootLayout from "./pages/RootLayout/RootLayout";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import HomePage from "./pages/HomePage/HomePage";
import { loader as homepageLoader } from "./pages/HomePage/services";
import Catalog from "./pages/Catalog/Catalog";
import { loader as catalogLoader } from "./pages/Catalog/services";

export default [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
        loader: homepageLoader,
      },
      {
        path: ":menuName",
        element: <Catalog />,
        loader: catalogLoader,
      },
    ],
  },
];
