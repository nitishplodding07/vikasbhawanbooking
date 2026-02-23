import AdminLayout from "../layout/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import Protected from "./protectedRoutes";

const dashboardRoutes = {
  path: "/dashboard",
  element: <AdminLayout />,
  children: [
    {
      index: true,
      element: (
        <Protected allowedRoles={["admin"]}>
          <Dashboard />
        </Protected>
      ),
    },
  ],
};

export default dashboardRoutes;
