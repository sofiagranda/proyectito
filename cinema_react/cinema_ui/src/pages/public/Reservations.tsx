import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableRow, Box, Typography } from '@mui/material';
import type { Reservation } from '../../types';
import cinemaApi from '../../api/cinemaApi';

// Definimos la interfaz para la respuesta paginada de reservas
interface PaginatedReservations {
    results: Reservation[];
    count: number;
}

const Reservations: React.FC = () => {
    const [reservations, setReservations] = useState<Reservation[]>([]);

    const fetchReservations = async () => {
        try {
            // 1. Tipamos la respuesta como la interfaz paginada
            const res = await cinemaApi.get<PaginatedReservations>('reservations/');

            // 2. Accedemos a .results
            setReservations(res.data.results);
        } catch (error) {
            console.error("Error al obtener reservas:", error);
        }
    };

    useEffect(() => { fetchReservations(); }, []);


    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>Historial de Operaciones (SQL)</Typography>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>ID (Postgres)</TableCell>
                        <TableCell>Cliente</TableCell>
                        <TableCell>Estado</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {/* El encadenamiento opcional ?. evita errores si la lista está cargando */}
                    {reservations?.map((res) => (
                        <TableRow key={res.id}>
                            <TableCell>{res.id}</TableCell>
                            <TableCell>{res.customer_name}</TableCell>
                            <TableCell>
                                <Typography
                                    sx={{
                                        fontWeight: 'bold',
                                        color: res.status === 'CANCELLED'
                                            ? 'red'
                                            : res.status === 'RESERVED'
                                                ? 'orange'
                                                : 'green'
                                    }}
                                >
                                    {res.status}
                                </Typography>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Box>
    );
};

export default Reservations;