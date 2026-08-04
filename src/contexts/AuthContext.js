import React, { createContext, useState } from "react";

export const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);

  function signIn(user, senha) {
    setUsuario({
      user: user,
      senha: senha,
    });
  }

  function signOut() {
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
