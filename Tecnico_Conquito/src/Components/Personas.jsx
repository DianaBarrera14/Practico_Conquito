import React, { useEffect, useState } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  IconButton,
  Button // Asegúrate de que Button esté importado
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Personas() {
  const navigate = useNavigate();
  const [personas, setPersonas] = useState([]);
  const [profesiones, setProfesiones] = useState([]);
  


  useEffect(() => {
    // Cargar profesiones primero
    axios.get('/api/tipo-profesiones')
      .then(res => setProfesiones(res.data))
      .catch(err => console.error('Error al cargar profesiones:', err));

    // Cargar personas
    axios.get('/api/personas')
      .then(res => setPersonas(res.data))
      .catch(err => console.error('Error al cargar personas:', err));
  }, []);

  const getProfessionName = (professionId) => {
    const profession = profesiones.find(p => p.id === professionId);
    return profession ? profession.nombre : 'Desconocida';
  };

  return (
    <Box sx={{ maxWidth: '95%', margin: 'auto', mt: 4, fontFamily: 'Open Sans, sans-serif' }}>
      <Typography variant="h5" gutterBottom>
        Listado de Personas
      </Typography>

      {/* Botón "Nueva Persona" */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 2 }}>
        <Button 
          variant="contained" 
          color="primary" 
          onClick={() => navigate('/crear/persona')}
        >
          + Nueva Persona
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nombres</TableCell>
              <TableCell>Apellidos</TableCell>
              <TableCell>Fecha de nacimiento</TableCell>
              <TableCell>Edad</TableCell>
              <TableCell>Profesión</TableCell>
              <TableCell>Dirección</TableCell>
              <TableCell>Teléfono</TableCell>
              <TableCell>Foto</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {personas.map((persona) => (
              <TableRow key={persona.id}>
                <TableCell>{persona.first_name}</TableCell>
                <TableCell>{persona.last_name}</TableCell>
                <TableCell>{persona.birth_date}</TableCell>
                <TableCell>{persona.age}</TableCell>
                <TableCell>{getProfessionName(persona.profession)}</TableCell>
                <TableCell>{persona.address}</TableCell>
                <TableCell>{persona.phone}</TableCell>
                <TableCell>{persona.photo_url}</TableCell>
                
                
                <TableCell align="right">
                  <IconButton onClick={() => navigate(`/personas/${persona.id}/editar`)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => navigate(`/personas/${persona.id}`)}>
                    <VisibilityIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}