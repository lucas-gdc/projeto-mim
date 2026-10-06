import express from 'express'
import pessoaRouter from './src/routes/pessoaRouter.js'
import sequelize from './src/config/database.js'

const app = express()
app.use(express.json())
app.use('/pessoa', pessoaRouter)
try {
    await sequelize.authenticate()
    await sequelize.sync()
    app.listen(3000, () => console.log("Servidozin rodando."))
} catch(erro) {
    console.error('Falha ao inicar: ', erro)
    process.exit(1)
}