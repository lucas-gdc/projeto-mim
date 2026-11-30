import validarCpf from 'validar-cpf';
import Pessoa from '../models/Pessoa.js'
import 'validar-cpf'

export async function listarPessoas() {
    return await Pessoa.findAll({ order: [['id', 'ASC']] })
}

export async function buscarPessoaPorId(id) {
    return await Pessoa.findByPk(id)
}

export async function cadastrarPessoa(dados, res) {
    const { cpf, nome, data_nascimento, endereco, email, telefone, senha, data_criacao, data_modificacao } = dados
    const cpfBuscado = await Pessoa.findOne({
        where: {
            cpf:
                dados.cpf
        }
    })
    if (!cpfBuscado) {
        if (/^[\p{L}\s]+$/u.test(dados.nome)) {
            if (/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g.test(dados.email)) {
                if (dados.telefone.length == 11) {
                    if (dados.senha && dados.senha != undefined && dados.senha > 7) {
                        if (validarCpf(dados.cpf)) {
                            if (!dados.data_criacao) {
                                if (!dados.data_modificacao) {
                                    let data2 = valida_data_nascimento(dados)
                                    if (dados.data_nascimento && dados.data_nascimento != undefined) {
                                        if (data2) {
                                            if (dados.endereco && dados.endereco != undefined) {
                                                if (/^[\d/]+$/u.test(dados.data_nascimento)) {
                                                    if (/^\d+$/.test(dados.telefone)) {
                                                        return Pessoa.create({ cpf, nome, data_nascimento, endereco, email, telefone, senha, data_criacao, data_modificacao })
                                                        res.status(201)
                                                    } else {
                                                        res.status(400).json({ message: "O telefone deve conter somente números." })
                                                    }
                                                } else {
                                                    res.status(400).json({ message: "A data de nascimento só pode números e barras." })
                                                }
                                            }
                                            else {
                                                res.status(400).json({ message: "O endereço não pode ser vaziao." })
                                            }
                                        } else {
                                            res.status(400).json({ message: "A pessoa deve ter mais de 14 anos." })
                                        }
                                    } else {
                                        res.status(400).json({ message: "A data de nascimento não pode ser vazia." })
                                    }
                                } else {
                                    res.status(400).json({ message: "A data de modificação vai ser passada automaticamente." })
                                }
                            } else {
                                res.status(400).json({ message: "A data de criação vai ser passada automaticamente." })
                            }
                        } else {
                            res.status(400).json({ message: "O CPF deve ser válido" })
                        }
                    } else {
                        res.status(400).json({ message: "A senha não deve ser vazia e deve ter no minímo 8 caracteres." })
                    }
                } else {
                    res.status(400).json({ message: "O número de telefone deve conter apenas números e 11 digítos" })
                }
            } else {
                res.status(400).json({ message: "O email precisa ser válido." })
            }
        } else {
            res.status(400).json({ message: "O nome deve conter somente letras." })
        }
    } else {
        res.status(400).json({ message: "Este CPF já foi cadastrado." })
    }
}

export async function atualizarPessoa(id, dados, res) {
    const pessoa = await buscarPessoaPorId(id)
    if (!pessoa) {
        return res.status(404).json({ message: "Pessoa não encontrada." })
    }
    const { cpf, nome, data_nascimento, endereco, email, telefone, senha } = dados
    if (cpf && cpf !== pessoa.cpf) {
        const cpfBuscado = await Pessoa.findOne({ where: { cpf } })
        if (cpfBuscado) {
            return res.status(400).json({ message: "Este CPF já foi cadastrado." })
        }
        if (!validarCpf(cpf)) {
            return res.status(400).json({ message: "O CPF deve ser válido" })
        }
    }
    if (nome && !/^[\p{L}\s]+$/u.test(nome)) {
        return res.status(400).json({ message: "O nome deve conter somente letras." })
    }
    if (email && !/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/g.test(email)) {
        return res.status(400).json({ message: "O email precisa ser válido." })
    }
    if (telefone && telefone.length !== 11) {
        return res.status(400).json({ message: "O número de telefone deve conter apenas números e 11 digítos" })
    }
    if (senha !== undefined && senha === null) {
        return res.status(400).json({ message: "A senha não deve ser vazia." })
    }
    if (data_nascimento) {
        let dataValida = valida_data_nascimento({ data_nascimento })
        if (!dataValida) {
            return res.status(400).json({ message: "A pessoa deve ter mais de 14 anos." })
        }
    }
    await pessoa.update({
        cpf: cpf ?? pessoa.cpf,
        nome: nome ?? pessoa.nome,
        data_nascimento: data_nascimento ?? pessoa.data_nascimento,
        endereco: endereco ?? pessoa.endereco,
        email: email ?? pessoa.email,
        telefone: telefone ?? pessoa.telefone,
        senha: senha ?? pessoa.senha,
        data_modificacao: new Date()
    })
    return res.status(200).json(pessoa)
}
export async function removerPessoa(id) {
    const Pessoa = await buscarPessoaPorId(id)
    if (Pessoa) {
        Pessoa.destroy()
    }
    return Pessoa
}

export function valida_data_nascimento(dados) {
    let dataAtual = new Date().toLocaleString('pt-br')
    if (Number(dataAtual.slice(6, 10)) - Number(dados.data_nascimento.slice(6, 10)) > 14)
        return true
    else
        if (Number(dataAtual.slice(6, 10)) - Number(dados.data_nascimento.slice(6, 10)) == 14 &&
            Number(dataAtual.slice(3, 5)) > (dados.data_nascimento.slice(3, 5)))
            return true
        else
            if (Number(dataAtual.slice(6, 10)) - Number(dados.data_nascimento.slice(6, 10)) == 14 &&
                Number(dataAtual.slice(3, 5)) == (dados.data_nascimento.slice(3, 5)) &&
                Number(dataAtual.slice(0, 2) > Number(dados.data_nascimento.slice(0, 2))))
                return true
    return false
}