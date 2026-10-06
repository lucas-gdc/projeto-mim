import * as candidaturaService from '../service/PROJETO-INTEGRADOR_service.js'

export async function listar(req, res) {
  const candidatura = await candidaturaService.listarCandidatura()

  return res.status(200).json(candidatura)
}

export async function cadastrar(req, res) {
  const candidatura = await candidaturaService.cadastrarCandidatura(req.body)
  return res.status(201).json(candidatura)
}
export async function buscar_id(req, res) {
  const candidatura = await candidaturaService.buscarCandidaturaPorId(req.params.id)
  if (!candidatura) {
    return res.status(404).json({ message: 'O candidatura não foi encontrada.' })
  }
  return res.status(200).json(candidatura)
}

export async function remover(req, res) {
  const candidatura = await candidaturaService.removerCandidatura(req.params.id)
  if (!candidatura) {
    return res.status(404).json({ message: 'Candidatura não encontrada' })
  }
  return res.status(200).json(candidatura)
}
export async function atualizar(req, res) {
  const candidatura = await candidaturaService.atualizarCandidatura(req.params.id, req.body)
  if (!candidatura) {
    return res.status(404).json({ message: 'Candidatura não encontrada' })
  }
  return res.status(200).json(candidatura)
}

export async function atualizarAprovado(req, res) {
  const candidatura = await candidaturaService.aprovadoParaVaga(req.params.id);
  if (!candidatura) {
    return res.status(404).json({ message: 'Candidatura não encontrada' });
  }
  return res.status(200).json(candidatura)
}

export async function atualizarSelecionado(req, res) {
  const candidatura = await candidaturaService.aprovadoSelecionadoVaga(req.params.id);
  if (!candidatura) {
    return res.status(404).json({ message: 'Candidatura não encontrada' });
  }
  if (candidatura.aprovado === false) {
    return res.status(500).json({message: 'O candidato precisa ser aprovado para a vaga primeiro'})
  }
  return res.status(200).json(candidatura)
}
