import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Personas from './Components/Personas';
import CrearPersona from './Components/CrearPersona';
// Ya no necesitas importar EditarPersona, ya que CrearPersona lo reemplaza.

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Personas />} />
        <Route path="/personas" element={<Personas />} />
        <Route path="/personas/:id" element={<Personas />} />
        
        {/* Ambas rutas ahora usan el mismo componente */}
        <Route path="/crear/persona" element={<CrearPersona />} />
        <Route path="/personas/:id/editar" element={<CrearPersona />} />
      </Routes>
    </Router>
  );
}

export default App;