
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';


export default function HomeScreen() {
  const [cantidad, setCantidad] = useState(1);

  const precio = 25000;
  const total = precio * cantidad;

  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.nombreProducto}>
          Producto de ejemplo
        </Text>

        <Text style={styles.precio}>
          Precio: ${precio.toLocaleString('es-CO')}
        </Text>

        <Text style={styles.cantidad}>
          Cantidad: {cantidad}
        </Text>

        <View style={styles.controles}>

          <Pressable
            style={styles.boton}
            onPress={() => setCantidad(Math.max(1, cantidad - 1))}
          >
            <Text style={styles.textoBoton}>-</Text>
          </Pressable>

          <Text style={styles.numero}>{cantidad}</Text>

          <Pressable
            style={styles.boton}
            onPress={() => setCantidad(cantidad + 1)}
          >
            <Text style={styles.textoBoton}>+</Text>
          </Pressable>

        </View>

        <Text style={styles.total}>
          Total: ${total.toLocaleString('es-CO')}
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  titulo : {
    marginBottom: 20,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc'
  },

  card: {
    backgroundColor: '#ffffff',
    width: '100%',
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',

    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },

  nombreProducto: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },

  precio: {
    fontSize: 16,
    opacity: 0.7,
    marginVertical: 10,
    color: '#666',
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
    backgroundColor: 'transparent'
  },

  boton: {
    backgroundColor: '#2e7d32',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },

  textoBoton: {
    color: '#fff',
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
    marginTop: 25,
  },

  cantidadTexto: {
    fontSize: 18, 
    marginHorizontal: 10
  }
  
});
