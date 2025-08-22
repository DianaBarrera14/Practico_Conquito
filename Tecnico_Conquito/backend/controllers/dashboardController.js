// controllers/dashboardController.js
const db = require('../models');

exports.personasPorProfesion = async (req, res) => {
  try {
    const data = await db.Persona.findAll({
      attributes: [
        [db.sequelize.fn('COUNT', db.sequelize.col('Persona.id')), 'count']
      ],
      include: [{
        model: db.TipoProfesion,
        as: 'tipoProfesion',
        attributes: ['nombre']
      }],
      group: ['tipoProfesion.nombre']
    });
    res.json(data);
  } catch (err) {
    console.error('Error al obtener datos por profesión:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};


// controllers/dashboardController.js
const { fn, col, literal } = require('sequelize');
// ...

exports.distribucionPorEdad = async (req, res) => {
  try {
    const data = await db.Persona.findAll({
      attributes: [
        [literal("CASE " +
            "WHEN age <= 18 THEN '0-18' " +
            "WHEN age BETWEEN 19 AND 35 THEN '19-35' " +
            "WHEN age BETWEEN 36 AND 60 THEN '36-60' " +
            "ELSE '60+' " +
            "END"), 'age_range'],
        [fn('COUNT', col('id')), 'count']
      ],
      group: 'age_range'
    });
    res.json(data);
  } catch (err) {
    console.error('Error al obtener datos por edad:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// controllers/dashboardController.js
// ...
exports.registrosPorMes = async (req, res) => {
  try {
    const data = await db.Persona.findAll({
      attributes: [
        [fn('DATE_FORMAT', col('created_at'), '%Y-%m'), 'month'],
        [fn('COUNT', col('id')), 'count']
      ],
      group: 'month',
      order: ['month']
    });
    res.json(data);
  } catch (err) {
    console.error('Error al obtener registros por mes:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};