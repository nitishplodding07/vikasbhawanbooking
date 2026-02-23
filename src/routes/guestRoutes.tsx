import { LoadingSpinner } from "@/components/common/Loader";
import { useAuth } from "../contexts/AuthContext";
import { Navigate } from "react-router-dom";

function Guest({ children }: any) {
  const { isLoggedIn, isAuthLoading } = useAuth();
  if (isAuthLoading) {
    return (
      <div className="flex items-center justify-center h-screen w-full">
        <LoadingSpinner />
      </div>
    );
  }
  if (isLoggedIn) {
    return <Navigate to={"/dashboard"} />;
  }
  
  return <>{children}</>;
}

export default Guest;
