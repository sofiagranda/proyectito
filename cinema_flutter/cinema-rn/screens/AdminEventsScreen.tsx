// src/screens/AdminEventsScreen.tsx
import React, { useEffect, useState } from 'react';
import { 
    View, Text, FlatList, TouchableOpacity, StyleSheet, 
    Alert, TextInput, KeyboardAvoidingView, Platform 
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import http from '../api/http'; 
import { ReservationEvent } from '../types/cinema';

export default function AdminEventsScreen() {
    const [events, setEvents] = useState<ReservationEvent[]>([]);
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    
    const [formData, setFormData] = useState({
        reservation_id: '',
        event_type: 'CREATED',
        source: 'MOBILE',
        note: ''
    });

    // --- LÓGICA DE CARGA Y AUTO-ID ---
    const loadEvents = async () => {
        setLoading(true);
        try {
            const res = await http.get('reservation-events/');
            const data = res.data;
            setEvents(data);
            
            // Si es un nuevo registro, sugerimos el siguiente ID disponible
            if (!editingId) {
                const nextId = getNextAvailableId(data);
                setFormData(prev => ({ ...prev, reservation_id: nextId }));
            }
        } catch (error) {
            Alert.alert("Error", "No se pudo conectar con MongoDB.");
        } finally {
            setLoading(false);
        }
    };

    const getNextAvailableId = (currentEvents: ReservationEvent[]) => {
        if (currentEvents.length === 0) return "1001";
        const ids = currentEvents.map(e => Number(e.reservation_id)).filter(id => !isNaN(id));
        const maxId = Math.max(...ids);
        return (maxId + 1).toString();
    };

    useEffect(() => { loadEvents(); }, []);

    // --- ACCIONES CRUD ---
    const handleSave = async () => {
        if (!formData.note) return Alert.alert("Error", "La nota es obligatoria");

        try {
            const dataToSend = { 
                ...formData, 
                reservation_id: parseInt(formData.reservation_id) 
            };

            if (editingId) {
                await http.put(`reservation-events/${editingId}/`, dataToSend);
                Alert.alert("Éxito", "Log de auditoría actualizado");
            } else {
                await http.post('reservation-events/', dataToSend);
                Alert.alert("Éxito", "Nuevo evento registrado en Mongo");
            }
            resetForm();
            loadEvents();
        } catch (error) {
            Alert.alert("Error", "No se pudo guardar el evento.");
        }
    };

    const deleteLog = (id: string) => {
        Alert.alert("Confirmar", "¿Eliminar este registro de auditoría?", [
            { text: "Cancelar" },
            { text: "Eliminar", style: "destructive", onPress: async () => {
                await http.delete(`reservation-events/${id}/`);
                loadEvents();
            }}
        ]);
    };

    const resetForm = () => {
        setFormData({ 
            reservation_id: getNextAvailableId(events), 
            event_type: 'CREATED', 
            source: 'MOBILE', 
            note: '' 
        });
        setEditingId(null);
    };

    const getBadgeColor = (type: string) => {
        const colors: any = { 
            'CREATED': '#FF9800', 'CONFIRMED': '#4CAF50', 
            'CANCELLED': '#F44336', 'CHECKED_IN': '#2196F3' 
        };
        return colors[type] || '#666';
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
            <View style={styles.formCard}>
                <Text style={styles.formTitle}>{editingId ? "📝 Editar Auditoría" : "✨ Nuevo Evento (Auto-ID)"}</Text>
                
                <View style={styles.idContainer}>
                    <Text style={styles.idLabel}>ID Reserva:</Text>
                    <TextInput 
                        style={[styles.input, styles.idInput]} 
                        editable={false} // Usuario no lo edita, se genera solo
                        value={formData.reservation_id} 
                    />
                    <MaterialCommunityIcons name="lock" size={16} color="#999" />
                </View>
                
                <Text style={styles.labelSmall}>Tipo de Evento:</Text>
                <View style={styles.chipRow}>
                    {['CREATED', 'CONFIRMED', 'CANCELLED', 'CHECKED_IN'].map(type => (
                        <TouchableOpacity 
                            key={type} 
                            style={[styles.chip, formData.event_type === type && styles.chipActive]}
                            onPress={() => setFormData({...formData, event_type: type})}
                        >
                            <Text style={[styles.chipText, formData.event_type === type && styles.chipTextActive]}>{type}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.labelSmall}>Origen (Source):</Text>
                <View style={styles.chipRow}>
                    {['WEB', 'MOBILE', 'SYSTEM'].map(src => (
                        <TouchableOpacity 
                            key={src} 
                            style={[styles.chip, styles.sourceChip, formData.source === src && styles.sourceActive]}
                            onPress={() => setFormData({...formData, source: src})}
                        >
                            <Text style={[styles.chipText, formData.source === src && styles.chipTextActive]}>{src}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TextInput 
                    style={styles.input} placeholder="Nota descriptiva del evento..."
                    value={formData.note} onChangeText={(t) => setFormData({...formData, note: t})}
                />

                <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                        <Text style={styles.btnText}>{editingId ? "Actualizar" : "Registrar Evento"}</Text>
                    </TouchableOpacity>
                    {editingId && (
                        <TouchableOpacity style={styles.cancelBtn} onPress={resetForm}>
                            <Text style={styles.btnText}>Cancelar</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <FlatList
                data={events}
                keyExtractor={(item) => item._id}
                refreshing={loading}
                onRefresh={loadEvents}
                renderItem={({ item }) => (
                    <View style={styles.logCard}>
                        <View style={styles.logHeader}>
                            <Text style={styles.resId}>ID: {item.reservation_id}</Text>
                            <View style={[styles.badge, {backgroundColor: getBadgeColor(item.event_type)}]}>
                                <Text style={styles.badgeText}>{item.event_type}</Text>
                            </View>
                        </View>
                        <Text style={styles.noteText}>{item.note}</Text>
                        <View style={styles.footer}>
                            <Text style={styles.sourceText}>📍 Origen: {item.source}</Text>
                            <View style={styles.actions}>
                                <TouchableOpacity onPress={() => {
                                    setEditingId(item._id);
                                    setFormData({
                                        reservation_id: item.reservation_id.toString(),
                                        event_type: item.event_type,
                                        source: item.source,
                                        note: item.note
                                    });
                                }} style={{marginRight: 15}}>
                                    <MaterialCommunityIcons name="pencil-outline" size={22} color="#4a90e2" />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => deleteLog(item._id)}>
                                    <MaterialCommunityIcons name="trash-can-outline" size={22} color="#ff5252" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                )}
                ListEmptyComponent={<Text style={{textAlign:'center', marginTop:20, color:'#999'}}>No hay auditoría disponible.</Text>}
            />
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f2f5', padding: 10 },
    formCard: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginBottom: 15, elevation: 4 },
    formTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 12, color: '#e91e63' },
    idContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f9f9f9', paddingHorizontal: 10, borderRadius: 8, marginBottom: 10 },
    idLabel: { fontSize: 13, color: '#666', marginRight: 5 },
    idInput: { flex: 1, fontWeight: 'bold', color: '#333', borderBottomWidth: 0 },
    input: { borderBottomWidth: 1, borderColor: '#ddd', padding: 8, marginBottom: 10, fontSize: 15 },
    labelSmall: { fontSize: 11, color: '#888', marginBottom: 5, fontWeight: 'bold', textTransform: 'uppercase' },
    chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12 },
    chip: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6, backgroundColor: '#eee' },
    chipActive: { backgroundColor: '#e91e63' },
    sourceChip: { backgroundColor: '#e3f2fd' },
    sourceActive: { backgroundColor: '#2196f3' },
    chipText: { fontSize: 10, color: '#555' },
    chipTextActive: { color: '#fff', fontWeight: 'bold' },
    buttonRow: { flexDirection: 'row', gap: 10, marginTop: 5 },
    saveBtn: { backgroundColor: '#333', padding: 14, borderRadius: 8, flex: 2, alignItems: 'center' },
    cancelBtn: { backgroundColor: '#999', padding: 14, borderRadius: 8, flex: 1, alignItems: 'center' },
    btnText: { color: '#fff', fontWeight: 'bold' },
    logCard: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: '#e91e63' },
    logHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
    resId: { fontWeight: 'bold', fontSize: 15, color: '#333' },
    badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 4 },
    badgeText: { color: '#fff', fontSize: 9, fontWeight: 'bold' },
    noteText: { color: '#555', fontSize: 14, marginBottom: 12 },
    footer: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#f0f0f0', paddingTop: 10, alignItems: 'center' },
    sourceText: { fontSize: 11, color: '#999', fontWeight: '600' },
    actions: { flexDirection: 'row', alignItems: 'center' }
});