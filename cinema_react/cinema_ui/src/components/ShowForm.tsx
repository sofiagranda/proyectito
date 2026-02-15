import React from 'react';
import { TextField, Button, Paper, Typography, Grid as Grid } from '@mui/material';
import type { Show } from '../types';

interface Props {
    form: Partial<Show>;
    setForm: (form: Partial<Show>) => void;
    onSave: () => void;
    isEditing: boolean;
}

const ShowForm: React.FC<Props> = ({ form, setForm, onSave, isEditing }) => {
    return (
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" gutterBottom>
                {isEditing ? 'Editar Show' : 'Agregar Nuevo Show'}
            </Typography>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 4 }}>
                    <TextField 
                        fullWidth label="Título de la Película" 
                        value={form.movie_title}
                        onChange={(e) => setForm({ ...form, movie_title: e.target.value })}
                    />
                </Grid>
                <Grid size={{ xs: 6, md: 2 }}>
                    <TextField 
                        fullWidth label="Sala" 
                        value={form.room}
                        onChange={(e) => setForm({ ...form, room: e.target.value })}
                    />
                </Grid>
                <Grid size={{ xs: 6, md: 2 }}>
                    <TextField 
                        fullWidth label="Precio" type="number"
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 2 }}>
                    <TextField 
                        fullWidth label="Asientos" type="number"
                        value={form.available_seats}
                        onChange={(e) => setForm({ ...form, available_seats: Number(e.target.value) })}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 2 }}>
                    <Button 
                        fullWidth variant="contained" color="primary" 
                        onClick={onSave} sx={{ height: '100%' }}
                    >
                        {isEditing ? 'Actualizar' : 'Guardar'}
                    </Button>
                </Grid>
            </Grid>
        </Paper>
    );
};

export default ShowForm;