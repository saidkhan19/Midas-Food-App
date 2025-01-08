import HomePage from "./pages/HomePage/HomePage";
import RootLayout from "./pages/RootLayout/RootLayout";

export default [
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: ":categoryId",
        element: <HomePage />,
      },
    ],
  },
];
