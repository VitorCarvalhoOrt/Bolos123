import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { AuthContext, AuthProvider } from "./src/contexts/AuthContext";
import Login from "./src/screens/Login";
import ListaProdutos from "./src/screens/ListaProdutos";

const Stack = createNativeStackNavigator();

function Rotas() {
  const { usuario } = useContext(AuthContext);

  return (
    <Stack.Navigator>
      {usuario === null ? (
        <Stack.Screen name="Login" component={Login} />
      ) : (
        <Stack.Screen name="Produtos" component={ListaProdutos} />
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <AuthProvider>
        <Rotas />
      </AuthProvider>
    </NavigationContainer>
  );
}
