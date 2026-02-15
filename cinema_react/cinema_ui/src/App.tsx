import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Button, Container, Box } from '@mui/material';
import ShowsList from './pages/public/ShowsList';
import Reservations from './pages/public/Reservations';
import AdminShows from './pages/admin/AdminShows';
import AdminRes from './pages/admin/AdminRes';

const App = () => {
  return (
    <BrowserRouter>
      <AppBar position="static" sx={{ mb: 4 }}>
        <Toolbar>
          <Button color="inherit" component={Link} to="/">Cartelera</Button>
          <Button color="inherit" component={Link} to="/reservas">Mis Reservas</Button>
          <Box sx={{ flexGrow: 1 }} /> {/* Espaciador */}
          <Button color="secondary" variant="contained" component={Link} to="/admin-shows" sx={{ mr: 1 }}>Admin Shows</Button>
          <Button color="secondary" variant="contained" component={Link} to="/admin-res">Admin Reservas</Button>
        </Toolbar>
      </AppBar>

      <Container>
        <Routes>
          <Route path="/" element={<ShowsList />} />
          <Route path="/reservas" element={<Reservations />} />
          <Route path="/admin-shows" element={<AdminShows />} />
          <Route path="/admin-res" element={<AdminRes />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
};

export default App;