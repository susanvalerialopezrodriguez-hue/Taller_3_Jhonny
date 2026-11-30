
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [cantidad, setCantidad] = useState(1);
  const precio = 25000;
  const total = precio * cantidad;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Tarjeta principal */}
      <ThemedView style={styles.card}>
        <ThemedText style={styles.nombreProducto}>
          Producto de ejemplo
        </ThemedText>

        <ThemedText style={styles.precio}>
          Precio: ${precio.toLocaleString('es-CO')}
        </ThemedText>

        <ThemedText style={styles.cantidad}>
          Cantidad: {cantidad}
        </ThemedText>

        <ThemedView style={styles.controles}>
          <Pressable
            style={styles.boton}
            onPress={() => setCantidad(Math.max(1, cantidad - 1))}
          >
            <ThemedText style={styles.textoBoton}>-</ThemedText>
          </Pressable>

          <ThemedText style={styles.numero}>
            {cantidad}
          </ThemedText>

          <Pressable
            style={styles.boton}
            onPress={() => setCantidad(cantidad + 1)}
          >
            <ThemedText style={styles.textoBoton}>+</ThemedText>
          </Pressable>
        </ThemedView>

        <ThemedText style={styles.total}>
          Total: ${total.toLocaleString('es-CO')}
        </ThemedText>
      </ThemedView>

      {/* Resumen separado de la tarjeta principal */}
      <ThemedView style={styles.resumenCard}>
        <ThemedText type="smallBold">
          Resumen del pedido
        </ThemedText>

        <ThemedText>
          Cantidad total: {cantidad}
        </ThemedText>

        <ThemedText>
          Total a pagar: ${total.toLocaleString('es-CO')} COP
        </ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    maxWidth: 420,
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#888888',
  },

  nombreProducto: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  precio: {
    fontSize: 18,
    marginBottom: 15,
    opacity: 0.7,
  },

  cantidad: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    backgroundColor: 'transparent',
  },

  boton: {
    backgroundColor: '#2e7d32',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },

  textoBoton: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  numero: {
    fontSize: 22,
    fontWeight: 'bold',
  },

  total: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginTop: 25,
  },

  resumenCard: {
    width: '100%',
    maxWidth: 420,
    marginTop: 20,
    padding: 18,
    borderRadius: 8,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#2e7d32',
    gap: 8,
  },
  
});
