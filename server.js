import express from 'express'
import pessoaRouter from './src/routes/routerPessoas.js'
import routerVagas from './src/routes/routerVagas.js'
import sequelize from './src/config/database.js'

const app = express()
app.use(express.json())
app.use('/pessoa', pessoaRouter)
app.use('/vagas', routerVagas)
try {
    await sequelize.authenticate()
    await sequelize.sync()
    app.listen(3000, () => console.log("Servidozin rodando."))
} catch(erro) {
    console.error('Falha ao inicar: ', erro)
    process.exit(1)
}