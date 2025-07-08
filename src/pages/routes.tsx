import { createBrowserRouter } from "react-router-dom";
import Root from "./Root";
import Home from "./Home";
import AboutUs from "./AboutUs"
import Error from "./Error"
import Berita from "./Berita"
import NewsDetail from "./NewsDetail";
import Kontak from "./Kontak"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/tentang-kami",
        element: <AboutUs />,
      },
      {
        path: "/berita",
        element: <Berita />,
      },
      {
        path: "/news/:id",
        element: <NewsDetail />,
      },
      {
        path: "/kontak",
        element: <Kontak />,
      }
    ],
    errorElement: <Error />,
  },
]);

export default router;
