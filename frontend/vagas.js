const vagas = []
const candidaturas_vagas = []
const pessoas_vagas = []

const lista_vagas_geral = document.getElementById('lista-vaga')
const lista_minhas_vagas = document.getElementById('lista-minhas-vagas')
const lista_home = document.getElementById('vagas-disponiveis')
const lista_minhas_candidaturas = document.getElementById('lista-minhas-candidaturas')

async function buscar_vaga() {
    const busca = await fetch('http://localhost:3000/vagas')
    const resposta = await busca.json()
    vagas.length = 0
    vagas.push(...(resposta.dados ?? resposta))

    await buscar_dados_candidatos()

    if (lista_vagas_geral) {
        listarTodasVagas(lista_vagas_geral, false)
    }
    if (lista_home) {
        listarTodasVagas(lista_home, true)
    }
    if (lista_minhas_vagas) {
        listarMinhasVagas()
    }
    if (lista_minhas_candidaturas) {
        listarMinhasCandidaturas()
    }
    if (!lista_vagas_geral && !lista_home && !lista_minhas_vagas && !lista_minhas_candidaturas && document.getElementById('idade_i')) {
        carregarVagaEditar()
    }
}
buscar_vaga()

async function buscar_dados_candidatos() {
    try {
        const buscaCand = await fetch('http://localhost:3000/candidaturas')
        const dadosCand = await buscaCand.json()
        const listaCand = dadosCand.dados ?? dadosCand
        if (Array.isArray(listaCand)) {
            candidaturas_vagas.length = 0
            candidaturas_vagas.push(...listaCand)
        }
    } catch (e) {
        console.log("Sem candidaturas carregadas")
    }

    try {
        const buscaPess = await fetch('http://localhost:3000/pessoa')
        const dadosPess = await buscaPess.json()
        const listaPess = dadosPess.dados ?? dadosPess
        if (Array.isArray(listaPess)) {
            pessoas_vagas.length = 0
            pessoas_vagas.push(...listaPess)
        }
    } catch (e) {
        console.log("Sem pessoas carregadas")
    }
}

function listarTodasVagas(elemento, mostrarBotaoCandidatar) {
    elemento.innerHTML = ""
    if (vagas.length === 0) {
        elemento.innerHTML = "<p>Nenhuma vaga cadastrada no momento.</p>"
        return
    }

    const id_pessoa = JSON.parse(localStorage.getItem("id_pessoa"))

    for (let i of vagas) {
        let botaoHtml = ""
        if (mostrarBotaoCandidatar) {
            const jaCandidatou = candidaturas_vagas.find(c => c.id_vaga == i.id && c.id_pessoa == id_pessoa)
            if (i.id_pessoa == id_pessoa) {
                botaoHtml = `<p><em>(Vaga criada por você)</em></p>`
            } else if (jaCandidatou) {
                botaoHtml = `<p><strong>Você já se candidatou a esta vaga.</strong></p>`
            } else {
                botaoHtml = `<button type="button" onclick="candidatarVaga(${i.id})">Candidatar-se</button><br>`
            }
        }

        elemento.innerHTML += `
            <p>
                <strong>Descrição:</strong> ${i.descricao}<br>
                <strong>Endereço:</strong> ${i.endereco}<br>
                <strong>Idade:</strong> ${i.idade_i} a ${i.idade_f} anos<br>
                <strong>Remuneração:</strong> R$ ${i.remuneracao}<br>
                <strong>Data/Horário:</strong> ${i.data_horario}<br>
                <strong>Carga Horária:</strong> ${i.carga_horaria}<br>
                <strong>Requisitos:</strong> ${i.requisito}<br>
                <strong>Escala:</strong> ${i.escala}<br>
                <strong>Benefícios:</strong> ${i.beneficios}<br>
                <strong>Quantidade:</strong> ${i.quantidade}
            </p>
            ${botaoHtml}
            <hr><br>
        `
    }
}

async function candidatarVaga(id_vaga) {
    const id_pessoa = JSON.parse(localStorage.getItem("id_pessoa"))
    if (!id_pessoa) {
        alert("Você precisa fazer login antes de se candidatar!")
        return
    }

    const resposta = await fetch('http://localhost:3000/candidaturas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_pessoa, id_vaga })
    })

    if (!resposta.ok) {
        alert("Erro ao realizar candidatura.")
        return
    }

    alert("Candidatura realizada com sucesso!")
    await buscar_vaga()
}
function listarMinhasCandidaturas() {
    const id_pessoa = JSON.parse(localStorage.getItem("id_pessoa"))
    lista_minhas_candidaturas.innerHTML = ""
    let achou = false

    for (let c of candidaturas_vagas) {
        if (c.id_pessoa == id_pessoa) {
            const v = vagas.find(item => item.id == c.id_vaga)
            if (v) {
                achou = true
                let statusTexto = "Aguardando análise"
                if (c.aprovar === true) statusTexto = "Aprovado pelo empregador"
                if (c.selecionado === true) statusTexto = "Selecionado para a vaga!"

                lista_minhas_candidaturas.innerHTML += `
                    <p>
                        <strong>Vaga:</strong> ${v.descricao}<br>
                        <strong>Endereço:</strong> ${v.endereco}<br>
                        <strong>Remuneração:</strong> R$ ${v.remuneracao}<br>
                        <strong>Carga Horária:</strong> ${v.carga_horaria}<br>
                        <strong>Status da Candidatura:</strong> ${statusTexto}<br>
                        <button type="button" onclick="cancelarCandidatura(${c.id})">Cancelar Candidatura</button>
                    </p><hr><br>
                `
            }
        }
    }

    if (!achou) {
        lista_minhas_candidaturas.innerHTML = `
            <p>Você ainda não se candidatou a nenhuma vaga.</p><br>
            <a href="home.html"><button type="button">Ver Vagas Disponíveis</button></a>
        `
    }
}

async function cancelarCandidatura(id_candidatura) {
    await fetch(`http://localhost:3000/candidaturas/${id_candidatura}`, {
        method: 'DELETE'
    })
    alert("Candidatura cancelada!")
    await buscar_vaga()
}

function listarMinhasVagas() {
    const id_pessoa = JSON.parse(localStorage.getItem("id_pessoa"))
    lista_minhas_vagas.innerHTML = ""
    let achou = false

    for (let i of vagas) {
        if (i.id_pessoa == id_pessoa) {
            achou = true
            lista_minhas_vagas.innerHTML += `
                <p>
                    <strong>Vaga: ${i.descricao}</strong><br>
                    Endereço: ${i.endereco}<br>
                    Remuneração: R$ ${i.remuneracao}<br>
                    Quantidade: ${i.quantidade}<br>
                    <a href="editar-vaga.html"><button type="button" onclick="irEditarVaga(${i.id})">Editar Vaga</button></a>
                    <button type="button" onclick="deletarVaga(${i.id})">Excluir Vaga</button>
                </p>
                <h4>Candidatos Inscritos:</h4>
            `

            let temCandidato = false

            for (let c of candidaturas_vagas) {
                if (c.id_vaga == i.id) {
                    const p = pessoas_vagas.find(item => item.id == c.id_pessoa)
                    if (p) {
                        temCandidato = true

                        let statusTexto = c.aprovar ? "Aceito" : "Aguardando"
                        let selecionadoTexto = c.selecionado ? "Sim" : "Não"

                        lista_minhas_vagas.innerHTML += `
                            <p>
                                <strong>Nome:</strong> ${p.nome} | <strong>Telefone:</strong> ${p.telefone} | <strong>Email:</strong> ${p.email}<br>
                                <strong>Status:</strong> ${statusTexto} | <strong>Selecionado:</strong> ${selecionadoTexto}<br>
                                <button type="button" onclick="aprovarCandidato(${c.id})">Aceitar</button>
                                <button type="button" onclick="recusarCandidato(${c.id})">Recusar</button>
                                <button type="button" onclick="selecionarCandidato(${c.id})">Selecionar</button>
                            </p>
                        `
                    }
                }
            }

            if (!temCandidato) {
                lista_minhas_vagas.innerHTML += `<p>Nenhum candidato se inscreveu nesta vaga ainda.</p>`
            }

            lista_minhas_vagas.innerHTML += `<hr><br>`
        }
    }

    if (!achou) {
        lista_minhas_vagas.innerHTML = `
            <p>Você ainda não criou nenhuma vaga.</p><br>
            <a href="cadastrarVaga.html"><button type="button">Adicionar Vaga</button></a>
        `
    }
}
async function cadastrarv() {
    const id_pessoa = JSON.parse(localStorage.getItem("id_pessoa"))
    if (!id_pessoa) {
        alert("Você precisa fazer login antes de cadastrar uma vaga!")
        return
    }

    const endereco = document.getElementById('endereco').value
    const idade_i = document.getElementById('idade_i').value
    const idade_f = document.getElementById('idade_f').value
    const remuneracao = document.getElementById('remuneracao').value
    const data_horario = document.getElementById('data_horario').value
    const descricao = document.getElementById('descricao').value
    const carga_horaria = document.getElementById('carga_horaria').value
    const requisito = document.getElementById('requisito').value
    const escala = document.getElementById('escala').value
    const beneficios = document.getElementById('beneficios').value
    const quantidade = document.getElementById('quantidade').value
    const status_vaga = document.getElementById('status_vaga').value

    if (!endereco.trim() || !idade_i || !idade_f || !remuneracao || !data_horario.trim() || !descricao.trim() || !carga_horaria.trim() || !requisito.trim() || !escala.trim() || !beneficios.trim() || !quantidade) {
        alert("Todos os campos devem ser preenchidos!")
        return
    }

    const continuidade = status_vaga === 'continuidade'
    const ativa = status_vaga === 'ativa'

    const vaga = {
        id_pessoa,
        endereco,
        idade_i: Number(idade_i),
        idade_f: Number(idade_f),
        remuneracao: Number(remuneracao),
        data_horario,
        descricao,
        carga_horaria,
        requisito,
        escala,
        beneficios,
        quantidade: Number(quantidade),
        continuidade,
        ativa
    }

    const resposta = await fetch('http://localhost:3000/vagas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vaga)
    })

    const resultado = await resposta.json()

    if (!resposta.ok) {
        alert(resultado.erro)
        return
    }

    alert("Vaga cadastrada com sucesso!")
    await buscar_vaga()
}

function irEditarVaga(id) {
    localStorage.setItem("id_vaga_editar", JSON.stringify(id))
}

function carregarVagaEditar() {
    const id_vaga = JSON.parse(localStorage.getItem("id_vaga_editar"))
    if (!id_vaga) return

    const v = vagas.find(item => item.id == id_vaga)
    if (v && document.getElementById('endereco') && document.getElementById('idade_i')) {
        document.getElementById('endereco').value = v.endereco
        document.getElementById('idade_i').value = v.idade_i
        document.getElementById('idade_f').value = v.idade_f
        document.getElementById('remuneracao').value = v.remuneracao
        document.getElementById('data_horario').value = v.data_horario
        document.getElementById('descricao').value = v.descricao
        document.getElementById('carga_horaria').value = v.carga_horaria
        document.getElementById('requisito').value = v.requisito
        document.getElementById('escala').value = v.escala
        document.getElementById('beneficios').value = v.beneficios
        document.getElementById('quantidade').value = v.quantidade
        if (document.getElementById('status_vaga')) {
            document.getElementById('status_vaga').value = v.continuidade ? 'continuidade' : 'ativa'
        }
    }
}

async function atualizarVaga() {
    const id_vaga = JSON.parse(localStorage.getItem("id_vaga_editar"))
    const endereco = document.getElementById('endereco').value
    const idade_i = document.getElementById('idade_i').value
    const idade_f = document.getElementById('idade_f').value
    const remuneracao = document.getElementById('remuneracao').value
    const data_horario = document.getElementById('data_horario').value
    const descricao = document.getElementById('descricao').value
    const carga_horaria = document.getElementById('carga_horaria').value
    const requisito = document.getElementById('requisito').value
    const escala = document.getElementById('escala').value
    const beneficios = document.getElementById('beneficios').value
    const quantidade = document.getElementById('quantidade').value

    let continuidade = false
    let ativa = true

    if (document.getElementById('status_vaga')) {
        const status_vaga = document.getElementById('status_vaga').value
        continuidade = status_vaga === 'continuidade'
        ativa = status_vaga === 'ativa'
    } else if (document.getElementById('continuidade') && document.getElementById('ativa')) {
        continuidade = document.getElementById('continuidade').checked
        ativa = document.getElementById('ativa').checked
    }

    const vaga = {
        endereco,
        idade_i: Number(idade_i),
        idade_f: Number(idade_f),
        remuneracao: Number(remuneracao),
        data_horario,
        descricao,
        carga_horaria,
        requisito,
        escala,
        beneficios,
        quantidade: Number(quantidade),
        continuidade,
        ativa
    }

    const resposta = await fetch(`http://localhost:3000/vagas/${id_vaga}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(vaga)
    })

    const resultado = await resposta.json()

    if (!resposta.ok) {
        alert(resultado.erro)
        return
    }

    alert("Vaga atualizada com sucesso!")
    if (document.getElementById('ir-minhas-vagas')) {
        document.getElementById('ir-minhas-vagas').click()
    }
}

async function deletarVaga(id) {
    await fetch(`http://localhost:3000/vagas/${id}`, {
        method: 'DELETE'
    })
    alert("Vaga excluída!")
    await buscar_vaga()
}

async function aprovarCandidato(id_candidatura) {
    await fetch(`http://localhost:3000/candidaturas/aprovado/${id_candidatura}`, {
        method: 'PUT'
    })
    alert("Candidato aceito!")
    await buscar_vaga()
}

async function recusarCandidato(id_candidatura) {
    await fetch(`http://localhost:3000/candidaturas/${id_candidatura}`, {
        method: 'DELETE'
    })
    alert("Candidato recusado!")
    await buscar_vaga()
}

async function selecionarCandidato(id_candidatura) {
    const resposta = await fetch(`http://localhost:3000/candidaturas/selecionado/${id_candidatura}`, {
        method: 'PUT'
    })
    const resultado = await resposta.json()

    if (!resposta.ok) {
        alert(resultado.message)
        return
    }

    alert("Candidato selecionado!")
    await buscar_vaga()
}
