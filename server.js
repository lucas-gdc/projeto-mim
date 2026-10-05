import express from 'express'
import { conexao } from './config/database.js'
import routerVagas from './routes/routerVagas.js'

const app = express()

app.use(express.json())

app.use('/vagas', routerVagas)

conexao()

app.listen(3000, ()=>{
  console.log('Servidor rodando')
})