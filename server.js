import express from 'express'
import cors from 'cors'
import candidaturasRouter from './src/routes/routerCandidaturas.js'
import pessoasRouter from './src/routes/routerPessoas.js'
import vagasRouter from './src/routes/routerVagas.js'
import sequelize from './src/config/database.js'
import routerLogin from './src/routes/routerLogin.js'

const app = express()

app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
    console.log(`${req.method} - ${req.url}`)
    next()
})

app.use('/candidaturas', candidaturasRouter)
app.use('/pessoa', pessoasRouter)
app.use('/vagas', vagasRouter)
app.use('/login', routerLogin)

app.use((req, res) => {
    res.status(404).json({
        erro: 'Rota não encontrada'
    })
})

try {
    await sequelize.authenticate()
    await sequelize.sync()

    app.listen(3000, () => {
        console.log('Servidor rodando!')
    })
} catch (erro) {
    console.error('Falha ao iniciar:', erro)
    process.exit(1)
}