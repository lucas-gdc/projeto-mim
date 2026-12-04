import Sequelize from 'sequelize'
import sequelize from '../config/database.js'
const { DataTypes } = Sequelize

const candidatura = sequelize.define('candidatura', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_pessoa: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  id_vaga: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  data_criacao: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  aprovar: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  selecionado: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  data_selecao: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  timestamps: false,
  tableName: 'candidatura'
})

export default candidatura
