import  { DataTypes } from 'sequelize'
import sequelize from '../config/database.js'

const Pessoa = sequelize.define('Pessoa',{
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    cpf:{
        type: DataTypes.TEXT,
        UNIQUE: true,
        allowNull: false
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    data_nascimento: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    endereco: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    email: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    telefone: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    senha: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    data_criacao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    data_modificacao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    timestamps: false,
    tableName: 'pessoa'
})

export default Pessoa