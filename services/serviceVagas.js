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

  if (idade_i <= 0 || idade_f <= 0 || quantidade <= 0 || remuneracao <= 0) {
    throw new Error('Não pode cadastrar nehuma das idades, quantidades ou remunerações menores que 0!')
  }

  if (
    !endereco &&
    !idade_i &&
    !idade_f &&
    !remuneracao &&
    !data_horario &&
    !descricao &&
    !carga_horaria &&
    !requisito &&
    !continuidade &&
    !escala &&
    !beneficios &&
    !id_pessoa &&
    !ativa &&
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

// export const getPartido = async()=>{
//   const partido = await Partido.findAll()

//   if(!partido){
//     throw new Error('Nenhum partido registrado')
//   }

//   return partido
// }

// export const updatePartido = async(id, {nome})=>{
//   const partido = await Partido.findByPk(id)

//   if(!partido){
//     throw new Error('Partido não encontrado')
//   }

//   partido.update({
//     nome: nome || partido.nome
//   })

//   return partido
// }

// export const deletePartido = async(id) =>{
//   const partido = await Partido.findByPk(id)

//   if(!partido){
//      throw new Error('Partido não encontrado')
//   }

//   partido.destroy()

//   return partido
// }
