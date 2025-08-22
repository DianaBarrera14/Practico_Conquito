const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Persona = sequelize.define('Persona', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  first_name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notNull: { msg: "Nombre es requerido" }
    }
  }, 
  last_name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notNull: { msg: "Apellido es requerido" }
    }
  }, 
  birth_date: {
    type: DataTypes.DATE,
    allowNull: false,
    validate: {
      notNull: { msg: "Fecha de nacimiento es requerida" }
    }
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      notNull: { msg: "Edad es requerida" }
    }
  },

  profession: {
    
    type: DataTypes.BIGINT, 
    allowNull: false,
    validate: {
      notNull: { msg: "Profesión es requerida" }
    }
  },

  address: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notNull: { msg: "Dirección es requerida" }
    }
  },

phone: {
  type: DataTypes.STRING, 
  allowNull: false,
  validate: {
    notNull: { msg: "Teléfono es requerido" },
    len: {
      args: [7, 15], // Valida que la longitud del texto esté entre 7 y 15 caracteres
      msg: "El teléfono debe tener entre 7 y 15 caracteres"
    }
  }
},

  photo_url: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notNull: { msg: "Foto es requerida" }
    }
  },
  created_at: {
    type: DataTypes.DATE
  },
  updated_at: {
    type: DataTypes.DATE
  },
 

}, {
  tableName: 'personas',
  timestamps: false,
  freezeTableName: true
});

module.exports = Persona;

