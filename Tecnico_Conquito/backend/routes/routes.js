const express = require('express');
const router = express.Router();
const personaController = require('../controllers/personaController')
const adjuntoController = require('../controllers/adjuntoController');
const uploadAdjuntos = require('../middlewares/uploadAdjuntosMiddleware');
const tipoprofesiones = require('../controllers/tipoprofesionesController')

//APIS DEL SISTEMA:

// Personas
router.get('/personas', personaController.getAllPersonas);
router.get('/personas/:id', personaController.getPersonaById); // Obtener Persona por ID
router.put('/personas/:id', personaController.updatePersona);  // Actualizar Persona por ID
router.post('/personas/:id/profesion', personaController.asociarProfesionesAPersona);
router.post('/crear/persona', personaController.crearPersona);


//Adjuntos por Persona
// GET: Obtener adjuntos de una persona
router.get('/personas/:id/adjuntos-original', adjuntoController.getAdjuntosPorPersona);

// GET: Obtener adjuntos de una persona para su descarga
router.get('/personas/:id/adjuntos', adjuntoController.getAdjuntosPorPersona);

// POST: Crear adjunto para una persona
router.post('/personas/:id/adjuntos', uploadAdjuntos, adjuntoController.crearAdjunto);


//Tipos de Profesiones
router.get('/tipo-profesiones', tipoprofesiones.getAllTipoProfesiones);

module.exports = router;


