import PageNotFound from "../pages/notFoundPage";
import Unauthorized from "../pages/unauthorized";
import LayoutSwitch from "./layoutSwitcher";

export const OtherRoutes = {
  path: "/",
  element: <LayoutSwitch  />,
  children: [
    {
      index: true,
      path: "*",
      element: <PageNotFound />,
    },
    {
      path: "unauthorized",
      element: <Unauthorized />,
    },
  ],
};
