// 
import express from 'express'
import candidaturasRouter from './routes/PROJETO-INTEGRADOR_routes.js'
import sequelize from './config/PROJETO-INTEGRADOR-DB.js'

const app = express()

app.use(express.json())

app.use((req, res, next) => {
    console.log(`${req.method} - ${req.url}`)
    next()
})

app.use('/candidaturas', candidaturasRouter);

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
