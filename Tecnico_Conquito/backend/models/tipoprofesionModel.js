const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const TipoProfesion = sequelize.define('TipoProfesion', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'tipo_profesion',
  timestamps: false, // si no tienes createdAt, updatedAt
  //freezeTableName:true
});

module.exports = TipoProfesion;