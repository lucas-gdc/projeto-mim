import { Sequelize } from 'sequelize'
import { fileURLToPath } from 'node:url'

const caminho = fileURLToPath(new URL('../../database/banco.sqlite', import.meta.url))

export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: caminho,
  logging: false,
})

export const conexao = () => {
  try {
    sequelize.authenticate()
    console.log('Conexão ao banco')
    sequelize.sync({
      alter: true
    })
  } catch (erro) {
    console.log('Não foi possível se conectar ao banco')
    process.exit(1)
  }
}

export default  sequelize