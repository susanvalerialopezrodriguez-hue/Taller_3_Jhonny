
import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [cantidad, setCantidad] = useState(1);

  const precio = 25000;
  const total = precio * cantidad;

  return (
    <ThemedView style={styles.container}>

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
           
        <ThemedView style={styles.resumenCard}>
          <ThemedText type="smallBold">
            Resumen del Pedido
          </ThemedText>

          <ThemedText>
            Cantidad total: {cantidad}
          </ThemedText>

          <ThemedText>
            Total a pagar: $ {total.toLocaleString('es-CO')} COP
          </ThemedText>
        </ThemedView>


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

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#888888',
  },

  nombreProducto: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  precio: {
    fontSize: 16,
    opacity: 0.7,
    marginBottom: 15,
  },

  cantidad: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  controles: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    backgroundColor: 'transparent',
  },

  boton: {
    backgroundColor: '#2e7d32',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },

  textoBoton: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  numero: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  total: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginTop: 25
  },

  resumenCard: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    width: '100%',
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#2e7d32',
  },

});
