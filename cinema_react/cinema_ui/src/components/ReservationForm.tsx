import React from 'react';
import { TextField, Button, Paper, Typography, Grid as Grid, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import type { Reservation, Show } from '../types';

interface Props {
    form: Partial<Reservation>;
    setForm: (form: Partial<Reservation>) => void;
    onSave: () => void;
    isEditing: boolean;
    shows: Show[]; // Nueva prop para las películas
}

const ReservationForm: React.FC<Props> = ({ form, setForm, onSave, isEditing, shows }) => {
    return (
        <Paper elevation={3} sx={{ p: 3, mb: 4, backgroundColor: '#fdfdfd' }}>
            <Typography variant="h6" gutterBottom >
                {isEditing ? 'Editar Reservation' : 'Crear Reservation'}
            </Typography>
            <Grid container spacing={2} alignItems="center">
                
                {/* Select de Películas en lugar de ID numérico */}
                <Grid size={{ xs: 12, sm: 4 }}>
                    <FormControl fullWidth>
                        <InputLabel>Película / Función</InputLabel>
                        <Select
                            label="Película / Función"
                            value={form.show || ''}
                            onChange={(e) => setForm({ ...form, show: Number(e.target.value) })}
                        >
                            {shows.map((s) => (
                                <MenuItem key={s.id} value={s.id}>
                                    {s.movie_title} (Sala: {s.room})
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                    <TextField 
                        fullWidth label="Nombre del Cliente"
                        value={form.customer_name || ''}
                        onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                    />
                </Grid>
                <Grid size={{ xs: 6, sm: 2 }}>
                    <TextField 
                        fullWidth label="Asientos" type="number"
                        value={form.seats || ''}
                        onChange={(e) => setForm({ ...form, seats: parseInt(e.target.value) })}
                    />
                </Grid>
                <Grid size={{ xs: 6, sm: 2 }}>
                    <Button 
                        fullWidth variant="contained"  
                        onClick={onSave} sx={{ height: 55 }}
                    >
                        {isEditing ? 'Actualizar' : 'Guardar'}
                    </Button>
                </Grid>
            </Grid>
        </Paper>
    );
};

export default ReservationForm;