import validarCpf from 'validar-cpf';
import Pessoa from '../models/Pessoa.js';

export async function listarPessoas() {
  return await Pessoa.findAll({ order: [['id', 'ASC']] });
}

export async function buscarPessoaPorId(id) {
  return await Pessoa.findByPk(id);
}

export async function cadastrarPessoa(dados, res) {
  const { cpf, nome, data_nascimento, endereco, email, telefone, senha, data_criacao, data_modificacao } = dados;

  if (data_criacao) {
    return res.status(400).json({ message: "A data de criação vai ser passada automaticamente." });
  }
  if (data_modificacao) {
    return res.status(400).json({ message: "A data de modificação vai ser passada automaticamente." });
  }
  if (!cpf || !validarCpf(String(cpf))) {
    return res.status(400).json({ message: "O CPF deve ser válido." });
  }

  const cpfBuscado = await Pessoa.findOne({ where: { cpf } });
  if (cpfBuscado) {
    return res.status(400).json({ message: "Este CPF já foi cadastrado." });
  }

  if (!nome || !/^[\p{L}\s]+$/u.test(nome)) {
    return res.status(400).json({ message: "O nome deve conter somente letras." });
  }
  if (!email || !/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
    return res.status(400).json({ message: "O email precisa ser válido." });
  }
  if (!telefone || !/^\d{11}$/.test(String(telefone))) {
    return res.status(400).json({ message: "O número de telefone deve conter apenas números e 11 dígitos." });
  }
  if (!senha || String(senha).trim().length < 8) {
    return res.status(400).json({ message: "A senha não deve ser vazia e deve ter no mínimo 8 caracteres." });
  }
  if (!endereco) {
    return res.status(400).json({ message: "O endereço não pode ser vazio." });
  }
  if (!data_nascimento || !/^[\d/]+$/.test(data_nascimento)) {
    return res.status(400).json({ message: "A data de nascimento é obrigatória e só pode conter números e barras e você deve ser maior de idade." });
  }
  if (!valida_data_nascimento(dados)) {
    return res.status(400).json({ message: "A pessoa deve ter mais de 14 anos." });
  }

  const novaPessoa = await Pessoa.create({ cpf, nome, data_nascimento, endereco, email, telefone, senha });
  return res.status(201).json(novaPessoa);
}

export async function atualizarPessoa(id, dados, res) {
  const pessoa = await buscarPessoaPorId(id);
  if (!pessoa) {
    return res.status(404).json({ message: "Pessoa não encontrada." });
  }

  const { cpf, nome, data_nascimento, endereco, email, telefone, senha } = dados;

  if (cpf && cpf !== pessoa.cpf) {
    if (!validarCpf(String(cpf))) {
      return res.status(400).json({ message: "O CPF deve ser válido" });
    }
    const cpfBuscado = await Pessoa.findOne({ where: { cpf } });
    if (cpfBuscado) {
      return res.status(400).json({ message: "Este CPF já foi cadastrado." });
    }
  }
  if (nome && !/^[\p{L}\s]+$/u.test(nome)) {
    return res.status(400).json({ message: "O nome deve conter somente letras." });
  }
  if (email && !/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
    return res.status(400).json({ message: "O email precisa ser válido." });
  }
  if (telefone && !/^\d{11}$/.test(String(telefone))) {
    return res.status(400).json({ message: "O número de telefone deve conter apenas números e 11 digítos" });
  }
  if (senha !== undefined && (!senha || String(senha).trim().length < 8)) {
    return res.status(400).json({ message: "A senha não deve ser vazia e deve ter no mínimo 8 caracteres." });
  }
  if (data_nascimento) {
    let dataValida = valida_data_nascimento({ data_nascimento });
    if (!dataValida) {
      return res.status(400).json({ message: "A pessoa deve ter mais de 14 anos." });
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
  });

  return res.status(200).json(pessoa);
}

export async function removerPessoa(id) {
  const pessoa = await buscarPessoaPorId(id);
  if (pessoa) {
    await pessoa.destroy();
  }
  return pessoa;
}

export function valida_data_nascimento(dados) {
  let dataAtual = new Date().toLocaleDateString('pt-br');
  if (Number(dataAtual.slice(6, 10)) - Number(dados.data_nascimento.slice(6, 10)) > 14) return true;
  else if (Number(dataAtual.slice(6, 10)) - Number(dados.data_nascimento.slice(6, 10)) == 14 && Number(dataAtual.slice(3, 5)) > Number(dados.data_nascimento.slice(3, 5))) return true;
  else if (Number(dataAtual.slice(6, 10)) - Number(dados.data_nascimento.slice(6, 10)) == 14 && Number(dataAtual.slice(3, 5)) == Number(dados.data_nascimento.slice(3, 5)) && Number(dataAtual.slice(0, 2)) >= Number(dados.data_nascimento.slice(0, 2))) return true;
  return false;
}
