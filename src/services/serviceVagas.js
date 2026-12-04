import { Vagas } from '../models/Vagas.js'

export const createVagas = async ({
  endereco,
  idade_i,
  idade_f,
  remuneracao,
  data_horario,
  descricao,
  carga_horaria,
  requisito,
  continuidade,
  escala,
  beneficios,
  id_pessoa,
  ativa,
  quantidade,
}) => {
  if (!id_pessoa) {
    throw new Error('É necessário estar logado para cadastrar uma vaga!')
  }

  if (idade_i <= 0 || idade_f <= 0 || quantidade <= 0 || remuneracao <= 0) {
    throw new Error('Não pode cadastrar nenhuma das idades, quantidades ou remunerações menores que 0!')
  }

  if (
    !endereco ||
    !idade_i ||
    !idade_f ||
    !remuneracao ||
    !data_horario ||
    !descricao ||
    !carga_horaria ||
    !requisito ||
    continuidade === undefined ||
    !escala ||
    !beneficios ||
    ativa === undefined ||
    !quantidade
  ) {
    throw new Error('Os campos precisam ser preenchidos corretamente!')
  }

  const vagas = await Vagas.create({
    endereco,
    idade_i,
    idade_f,
    remuneracao,
    data_horario,
    descricao,
    carga_horaria,
    requisito,
    continuidade,
    escala,
    beneficios,
    id_pessoa,
    ativa,
    quantidade,
  })
  return vagas
}

export const getVagas = async () => {
  const vagas = await Vagas.findAll()

  if (!vagas) {
    throw new Error('Nenhuma vaga registrada')
  }

  return vagas
}

export const updateVagas = async (id, {
  endereco,
  idade_i,
  idade_f,
  remuneracao,
  data_horario,
  descricao,
  carga_horaria,
  requisito,
  continuidade,
  escala,
  beneficios,
  id_pessoa,
  ativa,
  quantidade,
}) => {
  const vagas = await Vagas.findByPk(id)

  if (!vagas) {
    throw new Error('Vaga não encontrada')
  }

  await vagas.update({
    endereco: endereco ?? vagas.endereco,
    idade_i: idade_i ?? vagas.idade_i,
    idade_f: idade_f ?? vagas.idade_f,
    remuneracao: remuneracao ?? vagas.remuneracao,
    data_horario: data_horario ?? vagas.data_horario,
    descricao: descricao ?? vagas.descricao,
    carga_horaria: carga_horaria ?? vagas.carga_horaria,
    requisito: requisito ?? vagas.requisito,
    continuidade: continuidade ?? vagas.continuidade,
    escala: escala ?? vagas.escala,
    beneficios: beneficios ?? vagas.beneficios,
    id_pessoa: id_pessoa ?? vagas.id_pessoa,
    ativa: ativa ?? vagas.ativa,
    quantidade: quantidade ?? vagas.quantidade,
  })

  return vagas
}

export const deleteVagas = async (id) => {
  const vagas = await Vagas.findByPk(id)

  if (!vagas) {
    throw new Error('Vaga não encontrada')
  }

  await vagas.destroy()

  return vagas
}
