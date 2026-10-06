import candidatura from '../models/Candidaturas.js'

export async function listarCandidatura() {
    return await candidatura.findAll({ order: [['id', 'ASC']] })
}
export async function buscarCandidaturaPorId(id) {
    const Candidatura = await candidatura.findByPk(id)
    console.log(id)
    return Candidatura
}

export async function cadastrarCandidatura(dados) {
    const { id_pessoa, id_vaga } = dados
    console.log(id_pessoa, id_vaga)
    return candidatura.create({ id_pessoa, id_vaga })
}

export async function removerCandidatura(id) {
    const candidatura = await buscarCandidaturaPorId(id)
    if (candidatura) {
        candidatura.destroy();
    }
    return candidatura
}

export async function atualizarCandidatura(id, dados) {
    const { id_pessoa, id_vaga } = dados
    const candidatura = await buscarCandidaturaPorId(id);
    if (candidatura) {
        candidatura.update({ id_pessoa, id_vaga });
    }
    return candidatura
}

export async function aprovadoParaVaga(id) {
    const candidaturaEncontrada = await buscarCandidaturaPorId(id);
    if (!candidaturaEncontrada) {
        return "Candidatura não encontrado"
    }
    candidaturaEncontrada.aprovar = true
    await candidaturaEncontrada.save()
    return candidaturaEncontrada
}

export async function selecionadoParaVaga(id) {
    const candidaturaEncontrada = await buscarCandidaturaPorId(id);
    if (!candidaturaEncontrada) {
        return "Candidatura não encontrado";
    }
    if (candidaturaEncontrada.aprovar === true) {
        candidaturaEncontrada.selecionado = true;
        await candidaturaEncontrada.save()
    }
    return candidaturaEncontrada;
}
