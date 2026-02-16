// src/screens/CatalogScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet } from 'react-native';
import { getMovieCatalog } from '../api/cinema.api';
import { MongoMovie } from '../types/cinema';

export default function CatalogScreen() {
  const [movies, setMovies] = useState<MongoMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getMovieCatalog()
      .then(res => setMovies(res.data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator size="large" style={styles.center} />;
  if (error) return <View style={styles.center}><Text>❌ Error al conectar con Mongo</Text></View>;

  return (
    <View style={styles.container}>
      <FlatList
        data={movies}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.movie_title}</Text>
            <Text style={styles.genre}>{item.genre} • {item.rating}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f0f0f0' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 10, marginBottom: 10, elevation: 2 },
  title: { fontSize: 18, fontWeight: 'bold' },
  genre: { color: '#666', marginTop: 5 }
});