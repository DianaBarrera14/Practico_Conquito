const path = require('path');
const fs = require('fs');
const AdjuntoPersona = require('../models/adjunto_personaModel'); // Asume que este es el modelo que creaste

// Obtener adjuntos asociados 
exports.getAdjuntosPorPersona = async (req, res) => {
  const personaId = req.params.id;

  try {
    const adjuntos = await AdjuntoPersona.findAll({
      where: { persona_id: personaId }
    });

    // MEJORA: Devuelve 404 si no hay adjuntos
    if (adjuntos.length === 0) {
      return res.status(404).json({ mensaje: 'No se encontraron adjuntos para esta persona' });
    }

    res.json(adjuntos);
  } catch (error) {
    console.error('Error al obtener adjuntos:', error);
    res.status(500).json({ error: 'Error al obtener adjuntos de persona' });
  }
};

// Crear múltiples adjuntos con multer
exports.crearAdjunto = async (req, res) => {
  const personaId = req.params.id;
  const file = req.files['photo_url'] ? req.files['photo_url'][0] : null;

  // MEJORA: Simplificamos la lógica. Asumimos que el input en el frontend se llama "photo_url"
  if (!file) {
    return res.status(400).json({ error: 'El archivo para photo_url es requerido' });
  }

  try {
    const nuevoRegistro = {
      persona_id: personaId,
      photo_url: file.path
    };

    const adjunto = await AdjuntoPersona.create(nuevoRegistro);

    res.status(201).json({
      mensaje: 'Adjunto guardado correctamente',
      adjunto
    });
  } catch (error) {
    console.error('Error al crear adjunto:', error);
    res.status(500).json({ error: 'Error al crear adjunto de persona' });
  }
};

// Obtiene adjuntos por ID de persona para su descarga (nombre de función corregido)
exports.getAdjuntosParaDescarga = async (req, res) => {
  const personaId = req.params.id;

  try {
    const adjuntos = await AdjuntoPersona.findAll({
      where: { persona_id: personaId }
    });

    if (adjuntos.length === 0) {
      return res.status(404).json({ mensaje: 'No se encontraron adjuntos para esta persona' });
    }

    const adjuntosValidos = adjuntos.map((adj) => {
      const rutaCompleta = adj.photo_url;
      if (rutaCompleta && fs.existsSync(path.resolve(rutaCompleta))) {
        return {
          nombre: path.basename(rutaCompleta),
          ruta: rutaCompleta.replace(/^.*?uploads[\\/]/, '').replace(/\\/g, '/')
        };
      }
      return null;
    }).filter(adj => adj !== null);

    res.json(adjuntosValidos);
  } catch (error) {
    console.error('Error al obtener adjuntos:', error);
    res.status(500).json({ error: 'Error al obtener adjuntos para descarga' });
  }
};