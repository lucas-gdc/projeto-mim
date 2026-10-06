import * as pessoaController from '../controllers/controllerPessoas.js'
import { Router } from 'express'

const router = Router()


router.get('/:id', pessoaController.buscar)

router.get('/', pessoaController.listar)

router.post('/', pessoaController.cadastrar)

router.put('/:id', pessoaController.atualizar)

router.delete('/:id', pessoaController.remover)

export default router