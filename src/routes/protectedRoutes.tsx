import React from "react";
import { Navigate } from "react-router-dom";
import { getCookie } from "../utils/cookies";
import { getSession } from "../utils/session";
import { useAuth } from "@/contexts/AuthContext";
import { LoadingSpinner } from "@/components/common/Loader";

interface ProtectedProps {
  children: React.ReactNode;
  allowedRoles?: string[];
}

const Protected: React.FC<ProtectedProps> = ({ children,allowedRoles=[] }) => {
  const {user,isAuthLoading} = useAuth();
  const session = getCookie() || getSession();
    if (isAuthLoading) {
    return (
      <div className="flex items-center justify-center h-screen w-full">
        <LoadingSpinner size={30} />
      </div>
    );
  }


  if (!session)  {
    return <Navigate to="/auth/login" replace />;
  }
if (user) {
    if (allowedRoles.length > 0 && !allowedRoles.includes(user?.user_type)) {
      return <Navigate to={"/unauthorized"} />;
    }
  }
  return <>{children}</>;
};

export default Protected;
