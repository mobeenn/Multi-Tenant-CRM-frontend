import { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
   const [user, setUser] = useState(null); // placeholder user
   const [token, setToken] = useState(null);

   const login = async (email, password) => {
      // Placeholder API call
      console.log("Login called with:", email, password);
      const dummyUser = { id: 1, name: "Admin User", email };
      const dummyToken = "TOKEN_PLACEHOLDER";
      setUser(dummyUser);
      setToken(dummyToken);
      return { user: dummyUser, token: dummyToken };
   };

   const logout = () => {
      setUser(null);
      setToken(null);
   };

   return (
      <AuthContext.Provider value={{ user, token, login, logout }}>
         {children}
      </AuthContext.Provider>
   );
};

export const useAuth = () => useContext(AuthContext);
