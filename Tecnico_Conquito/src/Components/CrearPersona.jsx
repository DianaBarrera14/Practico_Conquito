import React, { useEffect, useState, useRef } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  MenuItem,
  Button,
  CircularProgress
} from '@mui/material';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import AdjuntosPersona from './AdjuntosPersona';

export default function CrearPersona() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [persona, setPersona] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [profesiones, setProfesiones] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Referencia al componente hijo AdjuntosPersona
  const adjuntosRef = useRef(null);

  useEffect(() => {
    // Carga las profesiones al iniciar
    axios.get('/api/tipo-profesiones')
      .then(res => {
        setProfesiones(res.data);
      })
      .catch(err => {
        console.error("Error al cargar profesiones:", err);
      });

    // Si hay un 'id' en la URL, estamos editando
    if (id) {
      setIsEditing(true);
      axios.get(`/api/personas/${id}`)
        .then(res => {
          setPersona(res.data);
        })
        .catch(err => {
          console.error("Error al cargar la persona:", err);
          alert("Error al cargar los datos de la persona.");
          navigate('/personas');
        });
    }
  }, [id, navigate]);

  const handleChangePersona = (e) => {
    const { name, value } = e.target;
    
    // Si el campo que cambia es 'birth_date', calcula la edad automáticamente
    if (name === 'birth_date' && value) {
        const today = new Date();
        const birthDate = new Date(value);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDifference = today.getMonth() - birthDate.getMonth();
        
        if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        
        setPersona(prev => ({ 
            ...prev, 
            birth_date: value,
            age: age.toString()
        }));
    } else {
        // Para todos los demás campos, actualiza el estado normalmente
        setPersona(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Paso 1: Crear o actualizar la persona
      if (isEditing) {
        await axios.put(`/api/personas/${id}`, persona);
      } else {
        const res = await axios.post('/api/crear/persona', persona);
        // Actualiza el estado con el ID de la nueva persona
        setPersona(res.data);
      }

      // Paso 2: Subir los adjuntos si existen
      if (adjuntosRef.current && adjuntosRef.current.tieneCambios()) {
        await adjuntosRef.current.handleGuardarAdjuntos(); 
      }

      alert('Registro guardado correctamente');
      navigate('/personas');
    } catch (err) {
      console.error(err);
      alert('Error al guardar el registro');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: '95%', margin: 'auto', mt: 4, fontFamily: 'Open Sans, sans-serif', fontSize: '16px' }}>
      <Typography variant="h5" gutterBottom>
        {isEditing ? `Editar Registro de ${persona.first_name}` : "Crear Nuevo Registro de Persona"}
      </Typography>
      <Paper sx={{ maxWidth: '95%', margin: 'auto', mt: 1, p: 3, borderRadius: 2 }} component="form" onSubmit={handleSubmit}>
        <Box display="grid" gap={2} gridTemplateColumns={{ xs: '1fr', sm: '1fr 1fr' }}>
          <TextField label="Nombres" name="first_name" value={persona.first_name || ''} onChange={handleChangePersona} fullWidth />
          <TextField label="Apellidos" name="last_name" value={persona.last_name || ''} onChange={handleChangePersona} fullWidth />
          <TextField label="Fecha de Nacimiento" name="birth_date" type="date" InputLabelProps={{ shrink: true }} value={persona.birth_date || ''} onChange={handleChangePersona} fullWidth />
          
          <TextField 
            label="Edad" 
            name="age" 
            value={persona.age || ''} 
            fullWidth 
            InputProps={{ readOnly: true }} 
          />
          
          <TextField
            select
            label="Profesión"
            name="profession"
            value={persona.profession || ''}
            onChange={handleChangePersona}
            fullWidth
          >
            {profesiones.map((profesion) => (
              <MenuItem key={profesion.id} value={profesion.id}>
                {profesion.nombre}
              </MenuItem>
            ))}
          </TextField>
          
          <TextField label="Dirección" name="address" value={persona.address || ''} onChange={handleChangePersona} fullWidth />
          <TextField label="Teléfono" name="phone" value={persona.phone || ''} onChange={handleChangePersona} fullWidth />
          
        </Box>
        
        {/* Renderiza tu componente de adjuntos. La prop 'personaId' se actualiza automáticamente. */}
        <Box sx={{ mt: 4 }}>
          <AdjuntosPersona personaId={persona.id} ref={adjuntosRef} />
        </Box>
        
        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : (isEditing ? "ACTUALIZAR" : "GUARDAR")}
          </Button>
          <Button
            variant="outlined"
            onClick={() => navigate('/personas')}
          >
            Regresar
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

