import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import PathConstants from "./pathConstants";

const ProtectedRoute = ({ children }) => {

  // the basic logic.
  // isAuthenticated should be implemented though.

  // const location = useLocation();

  // if (!isAuthenticated) {
  //   return (
  //     <Navigate
  //       to={PathConstants.LOGIN}
  //       state={{ from: location }}
  //       replace
  //     />
  //   );
  // }

  return children;
};

export default ProtectedRoute;