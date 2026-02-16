// src/screens/EventsScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, RefreshControl } from 'react-native';
import { getReservationEvents } from '../api/cinema.api';
import { ReservationEvent } from '../types/cinema';

export default function EventsScreen() {
  const [events, setEvents] = useState<ReservationEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchEvents = async () => {
    try {
      const res = await getReservationEvents();
      setEvents(res.data);
    } catch (error) {
      console.error("Error al cargar eventos de Mongo:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchEvents();
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#e91e63" />
        <Text style={{ marginTop: 10 }}>Cargando logs de Mongo...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📜 Historial de Reservas (NoSQL)</Text>
      <FlatList
        data={events}
        keyExtractor={(item) => item._id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => (
          <View style={styles.eventCard}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.event_type}</Text>
            </View>
            <Text style={styles.resId}>Reserva ID: #{item.reservation_id}</Text>
            <Text style={styles.note}>{item.note}</Text>
            <Text style={styles.date}>
              {new Date(item.timestamp).toLocaleString()}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No hay eventos registrados aún.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f8f9fa' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, color: '#2c3e50' },
  eventCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#e91e63', // Color distintivo para eventos
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#fce4ec',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 5,
  },
  badgeText: { color: '#ad1457', fontSize: 10, fontWeight: 'bold' },
  resId: { fontSize: 16, fontWeight: 'bold', color: '#34495e' },
  note: { fontSize: 14, color: '#7f8c8d', marginVertical: 4 },
  date: { fontSize: 11, color: '#bdc3c7', textAlign: 'right' },
  empty: { textAlign: 'center', marginTop: 50, color: '#95a5a6' }
});