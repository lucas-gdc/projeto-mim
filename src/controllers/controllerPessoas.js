import * as pessoaService from '../services/servicePessoas.js'
import * as loginService from '../services/serviceLogin.js'

export  async function listar (req,res) {
    const pessoas = await pessoaService.listarPessoas()
    return res.status(200).json(pessoas)
}

export  async function logar (req,res) {
    const login = await loginService.loginPessoa(req.body, res)
    return res.status(200).json(login)
}

export async function cadastrar (req,res) {
    const pessoa = await pessoaService.cadastrarPessoa(req.body, res)
    return res.status(201).json(pessoa)
}

export async function buscar (req,res) {
    const pessoa = await pessoaService.buscarPessoaPorId(req.params.id)
     if(!pessoa){
        return res.status(404).json({message: "A pessoa não foi encontrado."})
    }
    return res.status(200).json(pessoa)
}

export async function remover (req,res) {
    const pessoa = await pessoaService.removerPessoa(req.params.id)
     if(!pessoa){
        return res.status(404).json({message: "A pessoa não foi encontrado."})
    }else{
        return res.status(200).json(pessoa)
    }
}


export async function atualizar (req,res) {
    const pessoa = await pessoaService.atualizarPessoa(req.params.id, req.body, res)
     if(!pessoa){
        return res.status(404).json({message: "A pessoa não foi encontrado."})
    }else{
        return res.status(200).json(pessoa)
    }
}