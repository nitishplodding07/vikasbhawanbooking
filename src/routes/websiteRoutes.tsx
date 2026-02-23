import Home from "@/pages/website/home/home";
import PublicLayout from "../layout/PublicLayout";
import AvailabilityPage from "@/pages/website/availability/publicCalendar";

export const WebsiteRoutes = {
  path: "/",
  element: <PublicLayout />,
  children: [
    {
      index: true,
      element: <Home />,
    },
    {
      path:"availability",
      element: <AvailabilityPage />,
    },
  ],
};
