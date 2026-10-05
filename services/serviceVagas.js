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
  if (
    endereco &&
    idade_i &&
    idade_f &&
    remuneracao &&
    data_horario &&
    descricao &&
    carga_horaria &&
    requisito &&
    continuidade &&
    escala &&
    beneficios &&
    id_pessoa &&
    ativa &&
    quantidade
  ) {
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
  }else{
    throw new Error('Os campos precisam ser preenchidos corretamente!')
  }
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
