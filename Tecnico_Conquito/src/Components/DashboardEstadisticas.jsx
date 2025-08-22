import React, { useEffect, useState } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Grid 
} from '@mui/material';
import { Bar, Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import axios from 'axios';

// Registrar los componentes de Chart.js que vamos a usar
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

export default function DashboardEstadisticas() {
  const [profesionesData, setProfesionesData] = useState({ labels: [], datasets: [] });
  const [edadesData, setEdadesData] = useState({ labels: [], datasets: [] });
  const [registrosData, setRegistrosData] = useState({ labels: [], datasets: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [profesionesRes, edadesRes, registrosRes] = await Promise.all([
          axios.get('http://localhost:3001/api/dashboard/profesiones'),
          axios.get('http://localhost:3001/api/dashboard/edades'),
          axios.get('http://localhost:3001/api/dashboard/registros')
        ]);

        // Formatear datos para el gráfico de barras (Profesiones)
        const profesionesLabels = profesionesRes.data.map(item => item['tipoProfesion.nombre']);
        const profesionesCounts = profesionesRes.data.map(item => item.count);
        setProfesionesData({
          labels: profesionesLabels,
          datasets: [{
            label: 'N° de Personas',
            data: profesionesCounts,
            backgroundColor: 'rgba(53, 162, 235, 0.5)',
          }]
        });

        // Formatear datos para el gráfico de pastel (Edades)
        const edadesLabels = edadesRes.data.map(item => item.age_range);
        const edadesCounts = edadesRes.data.map(item => item.count);
        const pieColors = [
          'rgba(255, 99, 132, 0.5)', 
          'rgba(54, 162, 235, 0.5)', 
          'rgba(255, 206, 86, 0.5)', 
          'rgba(75, 192, 192, 0.5)'
        ];
        setEdadesData({
          labels: edadesLabels,
          datasets: [{
            label: 'Distribución por Edad',
            data: edadesCounts,
            backgroundColor: pieColors,
          }]
        });

        // Formatear datos para el gráfico de líneas (Registros por Mes)
        const registrosLabels = registrosRes.data.map(item => item.month);
        const registrosCounts = registrosRes.data.map(item => item.count);
        setRegistrosData({
          labels: registrosLabels,
          datasets: [{
            label: 'N° de Personas Registradas',
            data: registrosCounts,
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
          }]
        });

        setLoading(false);

      } catch (err) {
        console.error('Error al cargar datos del dashboard:', err);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h6">Cargando datos del dashboard...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4, maxWidth: '95%', margin: 'auto' }}>
      <Typography variant="h4" gutterBottom>
        Dashboard de Estadísticas
      </Typography>

      <Grid container spacing={4}>
        {/* Gráfico de Barras - Personas por Profesión */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" align="center" gutterBottom>
              Personas por Profesión
            </Typography>
            <Bar data={profesionesData} />
          </Paper>
        </Grid>

        {/* Gráfico de Pastel - Distribución por Edad */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" align="center" gutterBottom>
              Distribución por Rangos de Edad
            </Typography>
            <Pie data={edadesData} />
          </Paper>
        </Grid>

        {/* Gráfico de Líneas - Registros por Mes */}
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" align="center" gutterBottom>
              Personas Registradas por Mes
            </Typography>
            <Line data={registrosData} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}