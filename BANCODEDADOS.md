```
candidaturas
	| id - PK - INT
	| id_pessoa - INT
	| id_vaga - INT
	| aprovar - BOOL
	| selecionado - BOOL
	| data_criacao - DATE
	| data_selecao
```
```
pessoa
	| id - PK - INT
	| cpf - TEXT - UNIQUE
	| nome
	| data nascimento - DATE
	| endereco
	| email
	| telefone
	| senha
	| data_criacao - DATE
	| data_modificacao - DATE
```
```
vagas
	| id - PK - INT
	| endereco
	| idade_i - INT
	| idade_f - INT
	| remuneração - DECIMAL
	| data horário - DATE
	| descricao
	| carga_horaria
	| requisito
	| continuidade - BOOL
	| escala
	| beneficios
	| id_pessoa - INT
	| data criação - DATE
	| data modificação - DATE
	| ativa - BOOL
	| quantidade - INT
```
