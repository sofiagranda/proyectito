import { useEffect, useState } from 'react';
import {
    Table, TableBody, TableCell, TableHead, TableRow,
    Box, Paper, Typography, MenuItem, Select, Chip, Button
} from '@mui/material';
import cinemaApi from '../../api/cinemaApi';
import ReservationForm from '../../components/ReservationForm';
import type { Reservation, Show } from '../../types';

interface PaginatedResponse {
    results: Reservation[];
    count: number;
}

const AdminRes = () => {
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [shows, setShows] = useState<Show[]>([]);
    const [isEditing, setIsEditing] = useState<number | null>(null);
    const [form, setForm] = useState<Partial<Reservation>>({
        customer_name: '',
        show: 0,
        seats: 1,
        status: 'RESERVED'
    });

    const fetchRes = async () => {
        try {
            const res = await cinemaApi.get<PaginatedResponse>('reservations/');
            setReservations(res.data.results || res.data);
        } catch (error) {
            console.error("Error al cargar reservas:", error);
        }
    };

    const fetchData = async () => {
        try {
            // Cargamos ambas cosas: reservas y shows
            const [resReservations, resShows] = await Promise.all([
                cinemaApi.get('reservations/'),
                cinemaApi.get('shows/')
            ]);

            setReservations(resReservations.data.results || resReservations.data);
            setShows(resShows.data.results || resShows.data);
        } catch (error) {
            console.error("Error al cargar datos:", error);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleSave = async () => {
        try {
            if (isEditing) {
                await cinemaApi.put(`reservations/${isEditing}/`, form);
            } else {
                await cinemaApi.post('reservations/', form);
            }
            // Resetear
            setForm({ customer_name: '', show: 0, seats: 1, status: 'RESERVED' });
            setIsEditing(null);
            fetchRes();
        } catch (error) {
            alert("Error al procesar la reserva. Verifica el ID del Show y los datos.");
        }
    };

    const handleStatusChange = async (id: number, newStatus: string) => {
        try {
            await cinemaApi.patch(`reservations/${id}/`, { status: newStatus });
            fetchRes();
        } catch (error) {
            alert("Error al actualizar el estado");
        }
    };

    const handleDelete = async (id: number) => {
        if (window.confirm("¿Deseas eliminar esta reserva de forma permanente?")) {
            await cinemaApi.delete(`reservations/${id}/`);
            fetchRes();
        }
    };

    const handleEditClick = (res: Reservation) => {
        setForm(res);
        setIsEditing(res.id!);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    useEffect(() => { fetchRes(); }, []);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'CONFIRMED': return 'success';
            case 'CANCELLED': return 'error';
            default: return 'warning';
        }
    };

    return (
        <Box p={3}>
            <Typography variant="h4" mb={3} fontWeight="bold">Gestión de Reservation</Typography>

            {/* Formulario Modular igual que en Shows */}
            <ReservationForm
                form={form}
                setForm={setForm}
                onSave={handleSave}
                isEditing={!!isEditing}
                shows={shows} // Pasamos la lista de películas aquí
            />

            <Paper elevation={4} sx={{ borderRadius: 2, overflow: 'hidden' }}>
                <Table>
                    <TableHead sx={{ backgroundColor: '#eeeeee' }}>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Cliente</TableCell>
                            <TableCell>ID Show</TableCell>
                            <TableCell>Asientos</TableCell>
                            <TableCell align="center">Estado Actual</TableCell>
                            <TableCell>Cambiar Estado</TableCell>
                            <TableCell align="right">Acciones</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {reservations.map((r) => (
                            <TableRow key={r.id} hover>
                                <TableCell>{r.id}</TableCell>
                                <TableCell >{r.customer_name}</TableCell>
                                <TableCell>
                                    {shows.find(s => s.id === r.show)?.movie_title || `ID: ${r.show}`}
                                </TableCell>
                                <TableCell>{r.seats}</TableCell>
                                <TableCell align="center">
                                    <Chip
                                        label={r.status}
                                        color={getStatusColor(r.status) as any}
                                        variant="filled" size="small"
                                    />
                                </TableCell>
                                <TableCell>
                                    <Select
                                        value={r.status}
                                        size="small"
                                        onChange={(e) => handleStatusChange(r.id!, e.target.value)}
                                        sx={{ minWidth: 130 }}
                                    >
                                        <MenuItem value="RESERVED">RESERVED</MenuItem>
                                        <MenuItem value="CONFIRMED">CONFIRMED</MenuItem>
                                        <MenuItem value="CANCELLED">CANCELLED</MenuItem>
                                    </Select>
                                </TableCell>
                                <TableCell align="right">
                                    <Button onClick={() => handleEditClick(r)} variant="text" sx={{ mr: 1 }}>EDITAR</Button>
                                    <Button onClick={() => handleDelete(r.id!)} color="error" variant="text">ELIMINAR</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Box>
    );
};

export default AdminRes;