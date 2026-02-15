import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Grid as Grid, CircularProgress, Alert, Container } from '@mui/material';
import type { Show } from '../../types';
import cinemaApi from '../../api/cinemaApi';

// Definimos la interfaz para la respuesta paginada
interface PaginatedResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: Show[]; // Aquí es donde viven nuestros datos
}

const ShowsList: React.FC = () => {
    const [shows, setShows] = useState<Show[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchShows = async () => {
        try {
            // Tipamos el get con la interfaz de paginación
            const response = await cinemaApi.get<PaginatedResponse>('shows/');
            
            setShows(response.data.results); 
        } catch (err) {
            setError('Error al conectar con PostgreSQL');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchShows(); }, []);

    if (loading) return <CircularProgress sx={{ display: 'block', m: 'auto', mt: 5 }} />;
    if (error) return <Alert severity="error">{error}</Alert>;

    return (
        <Container sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>Cartelera (PostgreSQL)</Typography>
            <Grid container spacing={3}>
                {/* Usamos encadenamiento opcional ?. por seguridad */}
                {shows?.map((show) => (
                    <Grid key={show.id} size={{ xs: 12, sm: 6, md: 4 }}>
                        <Card elevation={3}>
                            <CardContent>
                                <Typography variant="h6">{show.movie_title}</Typography>
                                <Typography color="textSecondary">Sala: {show.room}</Typography>
                                <Typography variant="body1">Precio: ${show.price}</Typography>
                                <Typography variant="body2" >
                                    Asientos Disponibles: {show.available_seats}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
            
            {/* Si no hay resultados, mostramos un aviso */}
            {shows.length === 0 && (
                <Typography variant="body1" sx={{ mt: 2 }}>
                    No hay funciones disponibles en este momento.
                </Typography>
            )}
        </Container>
    );
};

export default ShowsList;