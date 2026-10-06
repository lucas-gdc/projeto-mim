import {sequelize}  from '../../config/database.js'
import { DataTypes } from 'sequelize'

export const Vagas = sequelize.define('Vagas', {
  id:{
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  endereco:{
    type: DataTypes.STRING,
    allowNull: false
  },
  idade_i:{
    type: DataTypes.INTEGER,
    allowNull: false
  },
  idade_f:{
    type: DataTypes.INTEGER,
    allowNull: false
  },
  remuneracao:{
    type: DataTypes.DECIMAL,
    allowNull: false
  },
  data_horario:{
    type: DataTypes.STRING,
    allowNull: false
  },
  descricao:{
    type: DataTypes.STRING,
    allowNull: false
  },
  carga_horaria:{
    type: DataTypes.STRING,
    allowNull: false
  },
  requisito:{
    type: DataTypes.STRING,
    allowNull: false
  },
  continuidade:{
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  escala:{
    type: DataTypes.STRING,
    allowNull: false
  },
  beneficios:{
    type: DataTypes.STRING,
    allowNull: false
  },
  id_pessoa:{
    type: DataTypes.INTEGER,
    allowNull: false
  },
  data_criacao:{
      type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  data_modificacao:{
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  ativa:{
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  quantidade:{
    type: DataTypes.INTEGER,
    allowNull: false
  }
},
{
  timestamps: false
}
)

