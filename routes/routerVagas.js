import * as controller from '../controllers/controllerVagas.js'
import express from 'express'

const roteador = express.Router()

roteador.post('/', controller.createVagas)

// roteador.get('/', controller.getVagas)

// roteador.put('/:id', controller.updateVagas)

// roteador.delete('/:id', controller.deleteVagas)

export default roteador