import React, { useContext } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { AuthContext } from "../contexts/AuthContext";
import { bolos } from "../data/Bolos";

export default function Produtos({ navigation }) {
  const { usuario } = useContext(AuthContext);

  if (!usuario) {
    return null;
  }

  const nomeUsuario = usuario.user;

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate("Produto", { bolo: item })}
    >
      <Text>{item.nome}</Text>
      <Text style={styles.sabor}>Sabor: {item.sabor}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.saudacao}>Bolo, {nomeUsuario}!</Text>
      <Text style={styles.subtitulo}>Catálogo de bolos</Text>
      <FlatList
        data={bolos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  saudacao: { fontSize: 20, fontWeight: "bold", marginBottom: 5 },
  subtitulo: { fontSize: 16, marginBottom: 15, color: "#666" },
  item: {
    padding: 15,
    backgroundColor: "#fff",
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2,
  },
  nomeBolo: { fontSize: 16, fontWeight: "bold" },
  veiculo: { fontSize: 14, color: "#555", marginTop: 4 },
});
