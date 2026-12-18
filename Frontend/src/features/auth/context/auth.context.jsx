import { useEffect, useState } from "react";
import { AuthContext } from "./auth.context.js";
import { getMe } from "../../services/auth.api.js";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const initializeAuth = async () => {
      try {
        const data = await getMe();
        if (!cancelled) {
          setUser(data?.user ?? null);
        }
      } catch {
        if (!cancelled) {
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setInitializing(false);
        }
      }
    };

    initializeAuth();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, setLoading, initializing }}
    >
      {children}
    </AuthContext.Provider>
  );
};
