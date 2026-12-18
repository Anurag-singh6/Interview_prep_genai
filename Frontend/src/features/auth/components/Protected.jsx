import { Navigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import loader from "../../../assets/loader/loading.gif";

const Protected = ({ children }) => {
  const { initializing, user } = useAuth();

  if (initializing) {
    return (
      <main>
        <img src={loader} alt="Loading..." />
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default Protected;
