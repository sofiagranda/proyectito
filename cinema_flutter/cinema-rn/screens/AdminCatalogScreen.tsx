// src/screens/AdminCatalogScreen.tsx
import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    FlatList,
    StyleSheet,
    Alert,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    Switch
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Importamos las interfaces
import { MongoMovie } from '../types/cinema';
import { createMovie, deleteMovie, getMovieCatalog, updateMovie } from '../api/cinema.api';
// Importamos las funciones reales de tu servicio API

export default function AdminCatalogScreen() {
    // --- ESTADOS ---
    const [movies, setMovies] = useState<MongoMovie[]>([]);
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    // Estado del formulario
    const [formData, setFormData] = useState({
        movie_title: '',
        genre: '',
        rating: 'PG-13',
        is_active: true,
    });

    // --- CARGAR DATOS ---
    const loadData = async () => {
        setLoading(true);
        try {
            const res = await getMovieCatalog();
            setMovies(res.data);
        } catch (error) {
            Alert.alert("Error de Conexión", "Asegúrate de que el backend esté corriendo en la IP correcta.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    // --- ACCIONES CRUD ---

    const handleSave = async () => {
        if (!formData.movie_title) return Alert.alert("Error", "El título es obligatorio");

        try {
            if (editingId) {
                await updateMovie(editingId, formData);
            } else {
                // Agreguemos un console.log para ver qué estamos enviando
                console.log("Enviando a Mongo:", formData);
                await createMovie(formData);
            }
            setFormData({ movie_title: '', genre: '', rating: 'PG-13', is_active: true });
            setEditingId(null);
            loadData();
            Alert.alert("Éxito", "Operación completada");
        } catch (e: any) {
            // ESTO TE DIRÁ EL ERROR REAL
            const serverError = e.response?.data ? JSON.stringify(e.response.data) : e.message;
            Alert.alert("Error del Servidor", serverError);
            console.log("Detalle del error:", e.response);
        }
    };

    const handleEditSetup = (item: MongoMovie) => {
        setFormData({
            movie_title: item.movie_title,
            genre: item.genre,
            rating: item.rating,
            is_active: item.is_active
        });
        setEditingId(item._id);
    };

    const handleDelete = (id: string) => {
        Alert.alert(
            "Confirmar Eliminación",
            "¿Estás seguro de que deseas borrar este registro de MongoDB?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Eliminar",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteMovie(id);
                            loadData();
                        } catch (e) {
                            Alert.alert("Error", "No se pudo eliminar.");
                        }
                    }
                }
            ]
        );
    };

    const resetForm = () => {
        setFormData({ movie_title: '', genre: '', rating: 'PG-13', is_active: true });
        setEditingId(null);
    };

    // --- RENDER ---
    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <View style={styles.formCard}>
                <Text style={styles.formTitle}>
                    {editingId ? "📝 Editando Película" : "✨ Nueva Película (NoSQL)"}
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Título de la película"
                    value={formData.movie_title}
                    onChangeText={(val) => setFormData({ ...formData, movie_title: val })}
                />

                <TextInput
                    style={styles.input}
                    placeholder="Género (Ej: Sci-Fi, Drama)"
                    value={formData.genre}
                    onChangeText={(val) => setFormData({ ...formData, genre: val })}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Rating (Ej: PG-13, R, G)"
                    value={formData.rating}
                    onChangeText={(val) => setFormData({ ...formData, rating: val })}
                />

                {/* Sección de is_active (Estado) */}
                <View style={styles.switchContainer}>
                    <Text style={styles.label}>
                        Estado: {formData.is_active ? "✅ Activo" : "❌ Inactivo"}
                    </Text>
                    <Switch
                        trackColor={{ false: "#767577", true: "#81b0ff" }}
                        thumbColor={formData.is_active ? "#f5dd4b" : "#f4f3f4"}
                        onValueChange={(val) => setFormData({ ...formData, is_active: val })}
                        value={formData.is_active}
                    />
                </View>

                <View style={styles.buttonRow}>
                    <TouchableOpacity
                        style={[styles.mainButton, { backgroundColor: editingId ? '#4a90e2' : '#e91e63' }]}
                        onPress={handleSave}
                    >
                        <Text style={styles.buttonText}>{editingId ? "Actualizar" : "Guardar en Mongo"}</Text>
                    </TouchableOpacity>

                    {editingId && (
                        <TouchableOpacity style={styles.cancelButton} onPress={resetForm}>
                            <Text style={styles.buttonText}>Cancelar</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <FlatList
                data={movies}
                keyExtractor={(item) => item._id}
                refreshing={loading}
                onRefresh={loadData}
                renderItem={({ item }) => (
                    <View style={styles.movieCard}>
                        <View style={styles.movieInfo}>
                            <Text style={styles.movieTitle}>{item.movie_title}</Text>
                            <Text style={styles.movieGenre}>{item.genre} • {item.rating}</Text>
                        </View>

                        <View style={styles.actions}>
                            <TouchableOpacity onPress={() => handleEditSetup(item)} style={styles.actionIcon}>
                                <MaterialCommunityIcons name="pencil" size={22} color="#4a90e2" />
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => handleDelete(item._id)} style={styles.actionIcon}>
                                <MaterialCommunityIcons name="delete" size={22} color="#ff5252" />
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
                ListEmptyComponent={<Text style={styles.emptyText}>No hay películas en el catálogo.</Text>}
            />
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f0f2f5', padding: 15 },
    formCard: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 15,
        marginBottom: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    formTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#333' },
    input: {
        backgroundColor: '#f9f9f9',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        fontSize: 16
    },
    buttonRow: { flexDirection: 'row', gap: 10 },
    mainButton: {
        flex: 1,
        padding: 15,
        borderRadius: 8,
        alignItems: 'center'
    },
    cancelButton: {
        flex: 1,
        backgroundColor: '#666',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center'
    },
    buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
    movieCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        alignItems: 'center'
    },
    switchContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        marginBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    label: {
        fontSize: 16,
        color: '#333',
    },
    movieInfo: { flex: 1 },
    movieTitle: { fontSize: 17, fontWeight: 'bold', color: '#1a1a1a' },
    movieGenre: { color: '#777', marginTop: 4 },
    actions: { flexDirection: 'row', gap: 5 },
    actionIcon: { padding: 8 },
    emptyText: { textAlign: 'center', marginTop: 20, color: '#999' }
});



