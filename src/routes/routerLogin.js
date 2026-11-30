import * as pessoaController from '../controllers/controllerPessoas.js'
import { Router } from 'express'

const router = Router()

router.post('/', pessoaController.logar)

export default router