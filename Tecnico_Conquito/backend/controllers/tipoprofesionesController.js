const TipoProfesion = require('../models/tipoprofesionModel')
module.exports.getAllTipoProfesiones = async (_, response) => {
    try {
        const tipoprofesiones = await TipoProfesion.findAll();
        response.json(tipoprofesiones);
    } catch (err) {
        console.error(err);
        response.status(500).json({ message: 'No se pudo encontrar los tipos de profesión' });
    }
};