const cpf = document.getElementById('cpf');
const nome = document.getElementById('nome');
const data_nascimento = document.getElementById('data_nascimento');
const endereco = document.getElementById('endereco');
const email = document.getElementById('email');
const telefone = document.getElementById('telefone');
const senha = document.getElementById('senha');

const cpflogin = document.getElementById('cpflogin');
const senhalogin = document.getElementById('senhalogin');

const dados_lista = document.getElementById('lista-pessoa');
const dados_perfil = document.getElementById('dados-perfil');

const pessoas = []

async function buscar_pessoa() {
    const busca = await fetch('http://localhost:3000/pessoa')
    const dados = await busca.json()
    pessoas.length = 0
    pessoas.push(...dados)
    console.log(pessoas)
    if (dados_lista)
        listarp();
    if (dados_perfil)
        mostrarp();
    if (nome && cpf && data_nascimento && !dados_lista)
        carregarp();
}
buscar_pessoa();

function listarp() {
    dados_lista.innerHTML = "";
    for (let i of pessoas) {
        dados_lista.innerHTML += `<p>Nome: ${i.nome} | CPF: ${i.cpf} | Email: ${i.email} | Telefone: ${i.telefone}</p><br>`;
    }
}

async function cadastrarp() {
    if (nome.value.trim() && cpf.value.trim() && data_nascimento.value.trim() && endereco.value.trim() && email.value.trim() && telefone.value.trim() && senha.value.trim()) {
        if (/^[A-Za-z\sÀ-ý]+$/.test(nome.value)) {
            if (/^\d{11}$/.test(cpf.value)) {
                let achou = false;
                for (let i of pessoas) {
                    if (i.cpf == cpf.value) {
                        achou = true;
                        alert(`Esta pessoa já está cadastrada!`)
                    }
                }
                if (!achou) {
                    let dataFormatada = data_nascimento.value;
                    if (data_nascimento.value[4] === '-') {
                        dataFormatada = data_nascimento.value.slice(8, 10) + '/' + data_nascimento.value.slice(5, 7) + '/' + data_nascimento.value.slice(0, 4);
                    }

                    const pessoa = {
                        cpf: cpf.value,
                        nome: nome.value,
                        data_nascimento: dataFormatada,
                        endereco: endereco.value,
                        email: email.value,
                        telefone: telefone.value,
                        senha: senha.value
                    }
                    const resposta = await fetch('http://localhost:3000/pessoa', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(pessoa)
                    })
                    const resultado = await resposta.json()

                    if (!resposta.ok) {
                        alert(resultado.message)
                        return
                    }

                    localStorage.setItem("id_pessoa", JSON.stringify(resultado.id))
                    alert(pessoa.nome + " está cadastrado(a).")
                    document.getElementById('ir-home').click()
                }
            } else {
                alert(`O CPF deve conter somente 11 digítos e somente números!`)
            }
        } else {
            alert(`O nome só pode conter letras, espaços e acentos!`)
        }
    } else {
        alert(`Todos os campos devem ser preenchidos!`)
    }
}

async function login() {
    if (cpflogin.value.trim() && senhalogin.value.trim()) {
        await buscar_pessoa();
        const p = await pessoas.find(item => item.cpf.trim() === cpflogin.value.trim() && item.senha.trim() === senhalogin.value.trim())

        if (!p) {
            alert("CPF ou senha incorretos!");
            return;
        }

        const dadosLogin = {
            cpf: cpflogin.value,
            senha: senhalogin.value
        }

        const busca = await fetch('http://localhost:3000/pessoa/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosLogin)
        })
        const resultado = await busca.json()

        localStorage.setItem("id_pessoa", JSON.stringify(p.id))
        alert("Login realizado com sucesso!")
    } else {
        alert(`CPF e senha não podem ser vazios!`)
    }
}

async function mostrarp() {
    const id = JSON.parse(localStorage.getItem("id_pessoa"))
    if (!id) {
        dados_perfil.innerHTML = "<p>Nenhuma pessoa logada.</p>";
        return;
    }

    const busca = await fetch(`http://localhost:3000/pessoa/${id}`)
    const p = await busca.json()

    if (!busca.ok) {
        dados_perfil.innerHTML = `<p>${p.message}</p>`;
        return;
    }

    dados_perfil.innerHTML = `
        <p>Nome: ${p.nome}</p>
        <p>CPF: ${p.cpf}</p>
        <p>Data de Nascimento: ${p.data_nascimento}</p>
        <p>Endereço: ${p.endereco}</p>
        <p>Email: ${p.email}</p>
        <p>Telefone: ${p.telefone}</p>
    `;
}

function editarPerfil() {
}

async function carregarp() {
    const id = JSON.parse(localStorage.getItem("id_pessoa"))
    if (id) {
        const busca = await fetch(`http://localhost:3000/pessoa/${id}`)
        const p = await busca.json()

        nome.value = p.nome
        cpf.value = p.cpf
        if (p.data_nascimento && p.data_nascimento[2] === '/') {
            data_nascimento.value = p.data_nascimento.slice(6, 10) + '-' + p.data_nascimento.slice(3, 5) + '-' + p.data_nascimento.slice(0, 2);
        } else {
            data_nascimento.value = p.data_nascimento;
        }
        endereco.value = p.endereco
        email.value = p.email
        telefone.value = p.telefone
        senha.value = p.senha
    }
}

async function atualizarPerfil() {
    const id = JSON.parse(localStorage.getItem("id_pessoa"))
    if (nome.value.trim() && cpf.value.trim() && data_nascimento.value.trim() && endereco.value.trim() && email.value.trim() && telefone.value.trim() && senha.value.trim()) {
        let dataFormatada = data_nascimento.value;
        if (data_nascimento.value[4] === '-') {
            dataFormatada = data_nascimento.value.slice(8, 10) + '/' + data_nascimento.value.slice(5, 7) + '/' + data_nascimento.value.slice(0, 4);
        }

        const pessoa = {
            cpf: cpf.value,
            nome: nome.value,
            data_nascimento: dataFormatada,
            endereco: endereco.value,
            email: email.value,
            telefone: telefone.value,
            senha: senha.value
        }

        const resposta = await fetch(`http://localhost:3000/pessoa/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pessoa)
        })
        const resultado = await resposta.json()

        if (!resposta.ok) {
            alert(resultado.message)
            return
        }

        alert(pessoa.nome + " foi atualizado(a).")
    } else {
        alert(`Todos os campos devem ser preenchidos!`)
    }
}

function sair() {
    localStorage.removeItem("id_pessoa")
    localStorage.removeItem("id_vaga_candidatura")
    localStorage.removeItem("id_vaga_editar")
    alert("Você saiu da sua conta!")
}