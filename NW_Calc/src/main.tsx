import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import Layout from "./ui/Layout.tsx";
import Calculator from "./pages/Calculator.tsx";
import PriceList from "./pages/PriceList.tsx";
import Projects from "./pages/Projects.tsx";
import "./styles/ui.css"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Calculator /> },
      { path: "price", element: <PriceList /> },
      { path: "projects", element: <Projects /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
