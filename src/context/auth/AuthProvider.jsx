import { AuthContext } from "./AuthContext";

export const AuthProvider = ({ children }) => {
  // const value = useMemo(
  //   () => ({
  //     user,
  //     token,
  //     isAuthenticated: Boolean(token),
  //     login,
  //     logout,
  //   }),
  //   [user, token, login, logout],
  // );

  return (
    <AuthContext.Provider value={null}>
      {children}
    </AuthContext.Provider>
  );
};
