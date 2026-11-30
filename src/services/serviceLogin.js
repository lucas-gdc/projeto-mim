import validarCpf from 'validar-cpf';
import Pessoa from '../models/Pessoa.js'
import 'validar-cpf'

export async function listarPessoas() {
    return await Pessoa.findAll({ order: [['id', 'ASC']] })
}

export async function buscarPessoaPorId(id) {
    return await Pessoa.findByPk(id)
}

export async function loginPessoa(dados, res) {
    
  const { cpflogin, senhalogin } = dados;
  if (!cpflogin || !senhalogin) {
    return res.status(400).json({ message: "CPF e senha são obrigatórios." });
  }

  if (!validarCpf(cpflogin)) {
    return res.status(400).json({ message: "O CPF deve ser válido." });
  }

  const pessoa = await Pessoa.findOne({ where: { cpf: cpflogin } });

  if (!pessoa) {
    return res.status(404).json({ message: "CPF não encontrado." });
  }

  if (pessoa.senha !== senhalogin) {
    return res.status(401).json({ message: "Senha incorreta." });
  }

  return res.status(200).json({ 
    message: "Login realizado com sucesso!",
    usuario: { id: pessoa.id, nome: pessoa.nome }
  });
}
