import { createBrowserRouter } from "react-router-dom";
import Sakhi from "./pages/Sakhi";

import Root from "./Root";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Schemes from "./pages/Schemes";
import FinancialLiteracy from "./pages/FinancialLiteracy";
import SchemeDetail from "./pages/SchemeDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { index: true, element: <Home /> },
      { path: "categories", element: <Categories /> },
      { path: "schemes", element: <Schemes /> },
      { path: "financial-literacy", element: <FinancialLiteracy /> },
      { path: "scheme/:id", element: <SchemeDetail /> },
      { path: "sakhi", element: <Sakhi /> },
    ],
  },
]);