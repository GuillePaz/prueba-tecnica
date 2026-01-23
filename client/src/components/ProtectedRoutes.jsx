import { Navigate, Outlet } from 'react-router';

const ProtectedRoutes = ({ canAccess, redirectPath = '/' }) => {
  if (!canAccess) {
    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;