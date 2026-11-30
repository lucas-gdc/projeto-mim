import * as serviceLogin from '../services/servicePessoas.js'

export  async function logar (req,res) {
    const pessoas = await pessoaService.()
    return res.status(200).json(pessoas)
}