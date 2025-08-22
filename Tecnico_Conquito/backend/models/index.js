const Sequelize = require('sequelize');
const sequelize = require('../config/db');

// Importar los modelos
const Persona = require('./personaModel');
const AdjuntoPersona = require('./adjunto_personaModel');
const TipoProfesion = require('./tipoprofesionModel');
const dashboardController = require('../controllers/dashboardController');

// Rutas para el Dashboard Estadístico
router.get('/api/dashboard/profesiones', dashboardController.personasPorProfesion);
router.get('/api/dashboard/edades', dashboardController.distribucionPorEdad);
router.get('/api/dashboard/registros', dashboardController.registrosPorMes);


// Crear el objeto principal para exportar
const db = {};

// Asignar Sequelize y los modelos al objeto db
db.sequelize = sequelize;
db.Persona = Persona;
db.AdjuntoPersona = AdjuntoPersona;
db.TipoProfesion = TipoProfesion;

// --- Definir las relaciones (Asociaciones) ---

// Relación 1 a muchos: Una Persona puede tener muchos Adjuntos
db.Persona.hasMany(db.AdjuntoPersona, {
  foreignKey: 'persona_id',
  as: 'adjuntos'
});

// Relación muchos a 1: Un Adjunto pertenece a una Persona
db.AdjuntoPersona.belongsTo(db.Persona, {
  foreignKey: 'persona_id',
  as: 'info_persona' 
});

// Relación 1 a 1 (o muchos a 1): Una Persona pertenece a un Tipo de Profesión
db.Persona.belongsTo(db.TipoProfesion, {
  foreignKey: 'profession',
  as: 'tipoProfesion'
});


// Exportamos el objeto db que contiene todo
module.exports = db;