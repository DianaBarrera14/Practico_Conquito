const db = require('../models');

// GET - Obtener todas las personas
module.exports.getAllPersonas = async (_, res) => {
  try {

    const personas = await db.Persona.findAll({
      include: [{
        model: db.AdjuntoPersona,
        as: 'adjuntos' 
      }]
    });
    res.json(personas);
  } catch (err) {
    console.error('❌ Error al obtener personas:', err);
    res.status(500).json({ error: 'Error al obtener personas' });
  }
};

// GET - Obtener una persona por ID
module.exports.getPersonaById = async (req, res) => {
  try {
    // También es una buena práctica incluir los adjuntos aquí
    const persona = await db.Persona.findByPk(req.params.id, {
      include: [{
        model: db.AdjuntoPersona,
        as: 'adjuntos'
      }]
    });
    if (!persona) {
      return res.status(404).json({ mensaje: 'Persona no encontrada' });
    }
    res.json(persona);
  } catch (err) {
    console.error('❌ Error al obtener persona por ID:', err);
    res.status(500).json({ error: 'Error al obtener persona' });
  }
};

// PUT - Actualizar Personas
exports.updatePersona = async (req, res) => {
  try {
    const persona = await db.Persona.findByPk(req.params.id);
    if (!persona) return res.status(404).json({ mensaje: 'Persona no encontrada' });

    await persona.update(req.body);
    res.json({ mensaje: 'Persona actualizada correctamente', persona });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST - Crear una nueva persona
exports.crearPersona = async (req, res) => {
  const {first_name, last_name, birth_date, age, profession, address, phone, photo_url} = req.body;

  try {
    const nuevoPersona = await db.Persona.create({
      first_name, 
      last_name, 
      birth_date, 
      age, 
      profession, 
      address, 
      phone, 
      photo_url
    });

    res.status(201).json({ mensaje: 'Persona creada exitosamente', persona: nuevoPersona });
  } catch (err) {
    console.error('Error al crear persona:', err);
    res.status(500).json({ error: 'Error al crear persona' });
  }
};

// POST - Asociar Profesión a una Persona
exports.asociarProfesionesAPersona = async (req, res) => {
  try {
    const personaId = req.params.id;
    const { profesionId } = req.body;

    const persona = await db.Persona.findByPk(personaId);

    if (!persona) {
      return res.status(404).json({ mensaje: 'Persona o Profesión no encontrada' });
    }

    res.status(200).json({ mensaje: 'Profesión asociada correctamente' });

  } catch (err) {
    console.error('❌ Error al asociar profesión:', err);
    res.status(500).json({ error: 'Error al asociar profesión' });
  }
};

exports.getAdjuntosByPersonaId = async (req, res) => {
  try {
    const personaId = req.params.id;
    const adjuntos = await db.AdjuntoPersona.findAll({
      where: { persona_id: personaId },
    });
    if (adjuntos.length === 0) {
      return res.status(404).json({ mensaje: 'No se encontraron adjuntos para esta persona' });
    }
    res.json(adjuntos);
  } catch (err) {
    console.error('❌ Error al obtener adjuntos:', err);
    res.status(500).json({ error: 'Error al obtener adjuntos de la persona' });
  }
};