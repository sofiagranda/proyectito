// src/screens/HomeScreen.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>🍿 Bienvenido al Sistema Cinema</Text>
      
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.navigate('Catalog')}
      >
        <Text style={styles.buttonText}>🎬 Ver Cartelera (Mongo)</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.button, { backgroundColor: '#4CAF50' }]} 
        onPress={() => navigation.navigate('Events')}
      >
        <Text style={styles.buttonText}>📜 Ver Logs (Mongo)</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  welcome: { fontSize: 22, fontWeight: 'bold', marginBottom: 40 },
  button: { 
    backgroundColor: '#e91e63', 
    padding: 15, 
    borderRadius: 10, 
    width: '80%', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '600' }
});