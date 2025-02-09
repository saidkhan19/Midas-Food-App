import RootLayout from "./pages/RootLayout/RootLayout";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import HomePage from "./pages/HomePage/HomePage";
import { loader as homepageLoader } from "./pages/HomePage/services";
import Catalog from "./pages/Catalog/Catalog";
import { loader as catalogLoader } from "./pages/Catalog/services";
import MealDetail from "./pages/MealDetail/MealDetail";
import { loader as mealDetailLoader } from "./pages/MealDetail/services";
import Cart from "./pages/Cart/Cart";

export const routes = [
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
        path: "cart",
        element: <Cart />,
      },
      {
        path: ":menuName",
        element: <Catalog />,
        loader: catalogLoader,
      },
      {
        path: ":menuName/:mealId",
        element: <MealDetail />,
        loader: mealDetailLoader,
      },
    ],
  },
];
