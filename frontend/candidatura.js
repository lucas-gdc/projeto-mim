const id_pessoa = document.getElementById('id_pessoa');
const id_vaga = document.getElementById('id_vaga');

const lista_minhas = document.getElementById('lista-minhas-candidaturas');

const candidaturas = []
const vagas = []

async function buscar_candidatura() {
    const busca = await fetch('http://localhost:3000/candidaturas')
    const dados = await busca.json()
    candidaturas.length = 0
    candidaturas.push(...dados)

    if (lista_minhas)
        listarMinhas();
    if (id_pessoa && id_vaga)
        preencherCampos();
}
buscar_candidatura();

async function buscar_vagas_cand() {
    const busca = await fetch('http://localhost:3000/vagas')
    const dados = await busca.json()
    vagas.length = 0
    vagas.push(...dados.dados)
}

function preencherCampos() {
    const pessoaLogada = JSON.parse(localStorage.getItem("id_pessoa"))
    const vagaEscolhida = JSON.parse(localStorage.getItem("id_vaga_candidatura"))

    if (pessoaLogada) {
        id_pessoa.value = pessoaLogada
    }
    if (vagaEscolhida) {
        id_vaga.value = vagaEscolhida
    }
}

async function listarMinhas() {
    await buscar_vagas_cand();
    const pessoaLogada = JSON.parse(localStorage.getItem("id_pessoa"))
    lista_minhas.innerHTML = "";

    for (let i of candidaturas) {
        if (i.id_pessoa == pessoaLogada) {
            const v = vagas.find(item => item.id == i.id_vaga)
            if (v) {
                lista_minhas.innerHTML += `<p>Vaga: ${v.descricao} | Endereço: ${v.endereco} | Remuneração: R$ ${v.remuneracao} | Aprovado: ${i.aprovar} | Selecionado: ${i.selecionado}</p><br>`;
            }
        }
    }
}

async function cadastrarcand() {
    if (id_pessoa.value.trim() && id_vaga.value.trim()) {
        let achou = false;
        for (let i of candidaturas) {
            if (i.id_pessoa == id_pessoa.value && i.id_vaga == id_vaga.value) {
                achou = true;
                alert(`Você já se candidatou para esta vaga!`)
            }
        }
        if (!achou) {
            const candidatura = {
                id_pessoa: Number(id_pessoa.value),
                id_vaga: Number(id_vaga.value),
                aprovar: false,
                selecionado: false
            }

            await fetch('http://localhost:3000/candidaturas', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(candidatura)
            })

            alert("Candidatura enviada com sucesso!")
            localStorage.removeItem("id_vaga_candidatura")
            await buscar_candidatura();
        }
    } else {
        alert(`ID da Pessoa e ID da Vaga não podem ser vazios!`)
    }
}
