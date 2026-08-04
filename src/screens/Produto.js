import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Produto({ route }) {
  const { bolo } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>{bolo.nome}</Text>
        <Text style={styles.info}>Sabor: {bolo.sabor}</Text>
        <Text style={styles.preco}>Preço: {bolo.preco}</Text>
        <Text style={styles.preco}>Peso: {bolo.peso}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center', backgroundColor: '#f5f5f5' },
  card: { width: '100%', padding: 20, backgroundColor: '#fff', borderRadius: 10, elevation: 3, alignItems: 'center' },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  info: { fontSize: 16, marginBottom: 5, color: '#333' },
  preco: { fontSize: 20, fontWeight: 'bold', color: '#2ecc71', marginTop: 15 }
});