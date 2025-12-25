import { createBrowserRouter } from "react-router";
import App from './App.jsx'
import {ProductWithParams} from './product/product.jsx'


export const router = createBrowserRouter([
    {
      path: "/",
      element: <App />,
    },
    {
      path: "/:id",
      element: <ProductWithParams />,
    },    
  ]);