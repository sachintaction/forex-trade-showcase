import ClientLayout from "@/components/client/ClientLayout";
import { Outlet, useLocation, Navigate } from "react-router-dom";

const ClientArea = () => {
  const location = useLocation();

  // Redirect /client to /client/trading-accounts by default
  if (location.pathname === "/client") {
    return <Navigate to="/client/trading-accounts" replace />;
  }

  return (
    <ClientLayout>
      <Outlet />
    </ClientLayout>
  );
};

export default ClientArea;
