const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AdjuntoPersona = sequelize.define('AdjuntoPersona', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true  
  },
 
  photo_url: {
    type: DataTypes.STRING,
    //allowNull: false
  },
  persona_id: {
    type: DataTypes.BIGINT,
    allowNull: false
  }
}, {
  tableName: 'adjuntos_persona',
  timestamps: false
});

module.exports = AdjuntoPersona;
