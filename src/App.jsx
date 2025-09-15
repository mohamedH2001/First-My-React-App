import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import Home from "./Components/Home/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./Components/NavBar/Navbar";
import Main from "./Components/Home/Main";
import Category from "./Components/category/Category";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Products from "./Components/products/products";
import Product from "./Components/products/product";
import Login from "./Components/Login/Login";
import ErrorPage from "./Components/ErroPage/ErrorPage";
import UseMohamed from './context/useContextUser';
import Cart from "./Components/cart/Cart";
import Tags from "./Components/Tags/tags";
import Post from "./Components/Post/Post";

const query = new QueryClient();

const router = createBrowserRouter( [
  {
    path: "/",
    Component: Home,
    children: [
      {
        index: true,
        Component: Main
      },
      {
        path: "category",
        Component: Category
      },
      {
        path: "products",
        Component: Products
      },
      {
        path: 'product/:id',
        Component: Product
      },
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'cart',
        Component: Cart
      },
      {
        path: "tags",
        Component: Tags
      },
      {
        path: 'post',
        Component: Post
      },
      {
        path: '*',
        Component: ErrorPage
      }
    ],
  },
] );


function App() {
  return (
    <>
      <QueryClientProvider client={ query }>
        <UseMohamed>
          <RouterProvider router={ router } />
          <ReactQueryDevtools />
        </UseMohamed>
      </QueryClientProvider>
    </>
  );
}

export default App;


//https://dummyjson.com/docs/products#products-categories

