import * as service from '../services/serviceVagas.js'

export const createVagas = async (req, res) => {
  try {
    const {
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
    } = req.body
    const vagas = await service.createVagas({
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

    res.status(201).json({
      sucesso: true,
      dados: vagas,
    })
  } catch (erro) {
    res.status(400).json({
      sucesso: false,
      erro: erro.message,
    })
  }
}

// export const getCandidato = async(req, res) =>{
//   try{
//   const candidato = await service.getCandidato()

//   res.status(200).json({
//     sucesso: true,
//     dados: candidato
//   })
// }catch(erro){
//   res.status(400).json({
//     sucesso: false,
//     erro: erro.message
//   })
// }
// }

// export const getCandidatoID = async(req, res) =>{
//   try{
//   const candidato = await service.getCandidatoID(req.params.id)

//   res.status(200).json({
//     sucesso: true,
//     dados: candidato
//   })
// }catch(erro){
//   res.status(400).json({
//     sucesso: false,
//     erro: erro.message
//   })
// }
// }

// export const updateCandidato = async(req, res) =>{
//   try{
//     const candidato = await service.updateCandidato(req.params.id, req.body)

//     res.status(200).json({
//       sucesso: true,
//       dados: candidato
//     })
//   }catch(erro){
//     res.status(400).json({
//       sucesso: false,
//       erro: erro.message
//     })
//   }
// }

// export const deleteCandidato = async(req, res)=>{
//   try{
//     const candidato = await service.deleteCandidato(req.params.id)

//     res.status(200).json({
//       sucesso: true,
//       dados: candidato
//     })

//   }catch(erro){
//     res.status(400).json({
//       sucesso: false,
//       erro: erro.message
//     })
//   }
// }
