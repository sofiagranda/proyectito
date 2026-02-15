import { useEffect, useState } from 'react';
import { Table, TableBody, Button, TableCell, TableHead, TableRow, Box, Paper, Typography } from '@mui/material';
import cinemaApi from '../../api/cinemaApi';
import ShowForm from '../../components/ShowForm'; // Importamos el componente modular
import type { Show } from '../../types';

const AdminShows = () => {
    const [shows, setShows] = useState<Show[]>([]);
    const [form, setForm] = useState<Partial<Show>>({
        movie_title: '',
        room: '',
        price: 0,
        available_seats: 0
    });
    const [isEditing, setIsEditing] = useState<number | null>(null);

    const fetchShows = async () => {
        try {
            const res = await cinemaApi.get('shows/');
            setShows(res.data.results || res.data);
        } catch (error) {
            console.error("Error al cargar shows");
        }
    };

    const handleSave = async () => {
        try {
            if (isEditing) {
                await cinemaApi.put(`shows/${isEditing}/`, form);
            } else {
                await cinemaApi.post('shows/', form);
            }
            // Resetear formulario y estado
            setForm({ movie_title: '', room: '', price: 0, available_seats: 0 });
            setIsEditing(null);
            fetchShows();
        } catch (error) {
            alert("Error al guardar la función. Revisa los datos.");
        }
    };

    const handleDelete = async (id: number) => {
        if (window.confirm("¿Seguro de eliminar esta función?")) {
            await cinemaApi.delete(`shows/${id}/`);
            fetchShows();
        }
    };

    const handleEditClick = (show: Show) => {
        setForm(show);
        setIsEditing(show.id);
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Feedback de UI
    };

    useEffect(() => { fetchShows(); }, []);

    return (
        <Box p={3}>
            <Typography variant="h4" mb={3} fontWeight="bold">Gestión de Shows</Typography>

            <ShowForm
                form={form}
                setForm={setForm}
                onSave={handleSave}
                isEditing={!!isEditing}
            />

            <Paper elevation={2}>
                <Table>
                    <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Película</TableCell>
                            <TableCell>Sala</TableCell>
                            <TableCell>Precio</TableCell>
                            <TableCell>Asientos</TableCell>
                            <TableCell align="center">Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {shows.map((s) => (
                            <TableRow key={s.id} hover>
                                <TableCell>{s.id}</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }}>{s.movie_title}</TableCell>
                                <TableCell>{s.room}</TableCell>
                                <TableCell>${s.price}</TableCell>
                                <TableCell>{s.available_seats}</TableCell>
                                <TableCell align="center">
                                    <Button
                                        onClick={() => handleEditClick(s)}
                                        variant="text"
                                        sx={{ mr: 1 }}
                                    >
                                        EDITAR
                                    </Button>
                                    <Button
                                        onClick={() => handleDelete(s.id)}
                                        variant="text"
                                        color="error"
                                    >
                                        BORRAR
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Box>
    );
};

export default AdminShows;