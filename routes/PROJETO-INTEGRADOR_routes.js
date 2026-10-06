import * as  candidaturaController  from '../controllers/PROJETO-INTEGRADOR_controllers.js'
import { Router } from 'express'

const router = Router()

router.get('/', candidaturaController.listar)

router.get('/:id',candidaturaController.buscar_id)

router.post('/', candidaturaController.cadastrar)
 
router.delete('/:id',candidaturaController.remover)

router.put('/:id',candidaturaController.atualizar)

router.put('/aprovados/:id', candidaturaController.atualizarAprovado)

router.put('/selecionado/:id', candidaturaController.atualizarSelecionado)
export default router