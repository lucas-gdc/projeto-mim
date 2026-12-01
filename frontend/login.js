const cpflogin = document.getElementById('cpflogin');
const senhalogin = document.getElementById('senhalogin');

const pessoas = []

async function buscar_pessoas_login() {
    const busca = await fetch('http://localhost:3000/pessoa')
    const dados = await busca.json()
    pessoas.length = 0
    pessoas.push(...dados)
}
buscar_pessoas_login();

async function login() {
    if (cpflogin.value.trim() && senhalogin.value.trim()) {
        await buscar_pessoas_login();
        const p = await pessoas.find(item => item.cpf.trim() === cpflogin.value.trim() && item.senha.trim() === senhalogin.value.trim())

        if (!p) {
            alert("CPF ou senha incorretos!");
            return;
        }

        const dadosLogin = {
            cpf: cpflogin.value,
            senha: senhalogin.value
        }

        await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosLogin)
        })

        localStorage.setItem("id_pessoa", JSON.stringify(p.id))
        alert("Bem-vindo(a), " + p.nome + "!")
        window.location.href = "home.html"
    } else {
        alert("CPF e senha não podem ser vazios!")
    }
}

function sair() {
    localStorage.removeItem("id_pessoa")
    localStorage.removeItem("id_vaga_candidatura")
    localStorage.removeItem("id_vaga_editar")
    alert("Você saiu da sua conta!")
}