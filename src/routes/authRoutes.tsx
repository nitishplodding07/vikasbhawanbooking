import Login from "../pages/auth/login";
import AuthLayout from "../layout/PublicLayout";
import Guest from "./guestRoutes";

const AuthRoutes = {
  path: "/auth",
  element: <AuthLayout />,
  children: [
    {
      path: "login",
      element: (
        <Guest>
          <Login />
        </Guest>
      ),
    },

    // {
    //   path: "forgot-password",
    //   element: <ForgetPasswords />,
    // },
    // {
    //   path: "generate-password",
    //   element: <GeneratePassword />,
    // },
  ],
};

export default AuthRoutes;
