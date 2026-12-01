
const candidaturas_vagas = []
const pessoas_vagas = []

async function buscar_dados_candidatos() {
    const buscaCand = await fetch('http://localhost:3000/candidaturas')
    const dadosCand = await buscaCand.json()
    candidaturas_vagas.length = 0
    candidaturas_vagas.push(...dadosCand)

    const buscaPess = await fetch('http://localhost:3000/pessoa')
    const dadosPess = await buscaPess.json()
    pessoas_vagas.length = 0
    pessoas_vagas.push(...dadosPess)
}

async function listarMinhasVagas() {
    await buscar_dados_candidatos();
    const id_pessoa = JSON.parse(localStorage.getItem("id_pessoa"))
    lista_minhas_vagas.innerHTML = "";
    let achou = false;

    for (let i of vagas) {
        if (i.id_pessoa == id_pessoa) {
            achou = true;
            lista_minhas_vagas.innerHTML += `
                <p>
                    Descrição: ${i.descricao}<br>
                    Endereço: ${i.endereco}<br>
                    Remuneração: R$ ${i.remuneracao}<br>
                    Quantidade: ${i.quantidade}<br>
                    <a href="editar-vaga.html"><button onclick="irEditarVaga(${i.id})">Editar</button></a>
                    <button onclick="deletarVaga(${i.id})">Excluir</button>
                </p>
            `;

            // Lista as pessoas que se candidataram nesta vaga
            for (let c of candidaturas_vagas) {
                if (c.id_vaga == i.id) {
                    const p = pessoas_vagas.find(item => item.id == c.id_pessoa)
                    if (p) {
                        lista_minhas_vagas.innerHTML += `
                            <p>
                                Candidato: ${p.nome} | Telefone: ${p.telefone} | Email: ${p.email}<br>
                                Aprovado: ${c.aprovar} | Selecionado: ${c.selecionado}<br>
                                <button onclick="aprovarCandidato(${c.id})">Aprovar</button>
                                <button onclick="selecionarCandidato(${c.id})">Selecionar</button>
                            </p>
                        `;
                    }
                }
            }
            lista_minhas_vagas.innerHTML += `<br>`;
        }
    }

    if (!achou) {
        lista_minhas_vagas.innerHTML = `
            <p>Você ainda não criou nenhuma vaga.</p><br>
            <a href="cadastrarVaga.html"><button type="button">Adicionar Vaga</button></a>
        `;
    }
}

async function aprovarCandidato(id_candidatura) {
    await fetch(`http://localhost:3000/candidaturas/${id_candidatura}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ aprovar: true })
    })
    alert("Candidato aprovado!")
    await buscar_vaga();
}

async function selecionarCandidato(id_candidatura) {
    await fetch(`http://localhost:3000/candidaturas/${id_candidatura}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selecionado: true })
    })
    alert("Candidato selecionado!")
    await buscar_vaga();
}
