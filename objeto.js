// const pessoa = {
//     nome: "joao",
//     idade:25,
//     falar:function(){
//         console.log("Olá,meu nome é"+ this.nome)
//     }
// }
// console.log(pessoa.nome)


//1
// const carro = {
// marca:"ferrari",
// modelo:"esportivo",
// ano:2009,
// }
// console.log(carro.modelo)


//2
// const aluno = {
//     nome:"Sanches",
//     idade:15,
// }
// aluno.idade="14"
// console.log(aluno.idade)

// 3
// const produto = {
//     nome:"seda",
//     preco:25,
//     function(){
//         console.log("o produto" + produto.nome + "custa: " + produto.preco)
//     }

//     }

// produto.function()

// 4
// const pessoa= {
//     nome: "sanches",
//     idade: 25,
// }

// console.log(pessoa.nome)
// console.log(pessoa["nome"])



// Altere o valor da propriedade preço no objeto produto de 50 para 80.

// const  valor= {
//     nome:"Sanches",
//     preco:50,
// }
// valor.preco="80"
// console.log(valor.preco)

// Adicione a propriedade nota no objeto aluno que possui apenas o nome.

// const aluno = {
//     nome:"sanches",
//     nota:10
// }

// Acesse as propriedades de um objeto usando notação ponto e colchetes.

// const pessoa= {
//     nome: "sanches",
//     idade: 25,
// }

// console.log(pessoa.nome)
// console.log(pessoa["nome"])

// Crie um objeto pessoa com um método falar() que mostre "Olá!".

// const falar = {

//     function(){
//         console.log("ola")
//     }
//     }

//     falar.function()

// Crie um objeto com método usando this para mostrar "Meu nome é João".

// const produto = {
//     nome:"joao",
//     function(){
//         console.log("Meu nome é " + this.nome)
//     }
//     }

// produto.function()

// Crie um objeto produto com nome, preço e método desconto(porcentagem) que diminui o preço.

// const produto= {
//     nome:"sanches",
//     preco:200,
//     metodoDesconto:0.15,
//     function(){
//         let formula=this.preco*this.metodoDesconto;
//         return formula-this.preco
//     }
// }

// console.log(produto.function())

// Crie um objeto aluno com nome e um array de notas e mostre todas as notas.

// const aluno={
//     nome:"sanches",
//     notas:[4,5,6]
// }

// console.log(aluno.notas)

// Percorra um objeto usando for...in e mostre suas propriedades.

// const carro = {
//   marca: "Toyota",
//   modelo: "Corolla",
//   ano: 2023
// };
// for (let Corolla in toyota  ) {
//   console.log(`${Corolla}: ${toyota[Corolla]}`);
// }


// Crie um objeto aluno com nome, array de notas e método media() que retorna a média.

// const aluno = {
//     nome:"sanches",
//     notas:[4,5],
//     function(){

//         media = (this.notas[0])+(this.notas[1])/2;
//         console.log("A media é : "+ media)
//     }
// }

// aluno.function()

// Crie um array de objetos alunos com nome e nota e mostre apenas os aprovados (nota maior ou igual a 7).

// const alunos =[
//     {nome: "sanches", nota:8.5},
//     {nome: "dlexa", nota:10},
//     {nome: "diogo", nota:5},
//     {nome: "dudu", nota:6},

// ];

// const aprovados = alunos.filter(aluno=> aluno.nota >=7);

// console.log(aprovados);

// Crie um objeto contaBancaria com saldo e métodos depositar(valor) e sacar(valor).

// const prompt = require("prompt-sync")();




// const contaBancaria = {
//     saldo:0,
//      depositar: function(){
//         const valor=Number(prompt("quanto você quer depositar?"));
//         this.saldo+=valor;
//         return this.saldo
//     }
//     ,
//      sacar: function(){
//         const valor=Number(prompt("quanto você quer sacar?"));
//         this.saldo-=valor;
//         return this.saldo
//     }
// }

// console.log(contaBancaria);
// contaBancaria.depositar()
// contaBancaria.sacar()
// console.log(contaBancaria)

// Crie um objeto usuario com nome, logado (true/false) e métodos login() e logout().

// const usuario = { 
//   nome: 'sanches', 
//   logado: false, 
//   login() { 
//     this.logado = true; 
//     console.log('Usuário acabou de logar'); 
//   }, 
//   logout() { 
//     this.logado = false; 
//     console.log('Usuário desligou...'); 
//   } 
// };

// console.log(usuario);

// Crie um objeto pessoa com um objeto endereco dentro contendo cidade e estado e mostre a cidade.

// const pessoa ={
//     endereço:["caxiasDoSul","RioGrandeDoSul"],
//     exibir(){
//         console.log("a cidade é : " + this.endereço[0])
//     }
// }

// pessoa.exibir();

// Crie um array de objetos produtos e filtre os produtos com preço maior que 100.

// const produtos = [
//     { nome: "sanches", preco: 8.5 },
//     { nome: "dudu", preco: 500 },
// ]
// const maioresQueCem=produtos.filter(produtos=> produtos.preco>=100);
// console.log(maioresQueCem)

// Crie um objeto sistema com um array usuarios e um método adicionarUsuario(nome).

// const sistema = {
//     usuarios: ["sanches", "flexa"],
//     adicionarUsuario(nome) {
//         this.usuarios.push(nome)
//     },
// listarUsuarios() {
// for (let i=0; i<this.usuarios.length; i++){
//     console.log(this.usuarios[i]);
// }

//         for (usuario of this.usuarios) {
//             console.log(usuario)
//         }
//     }
// }
// sistema.adicionarUsuario("joana")
// console.log(sistema.usuarios)
// sistema.listarUsuarios()

// No mesmo objeto, crie um método listarUsuarios().


// Crie um objeto carrinho com array produtos e métodos adicionar(produto), remover(nome) e total().

// const carrinho = {
//   produtos: ['shampoo', 'sabonete'],

//   adicionarProduto() {
//     // Usamos uma variável diferente de 'produto' para não conflitar
//     const novoProduto = prompt("Qual produto deseja adicionar?");
//     if (novoProduto) {
//       this.produtos.push(novoProduto);
//       console.log(`${novoProduto} adicionado!`);
//     }
//   },

//   removerProduto() {
//     const produtoParaRemover = prompt("Qual produto deseja remover?");
//     const index = this.produtos.indexOf(produtoParaRemover);

//     if (index !== -1) {
//       this.produtos.splice(index, 1); // Remove o item na posição encontrada
//       console.log(`${produtoParaRemover} removido.`);
//     } else {
//       console.log("Produto não encontrado.");
//     }
//   }
// };

// carrinho.adicionarProduto()

// Crie um sistema de notas que permita cadastrar alunos, calcular média e mostrar aprovados.


// class Aluno {
//     constructor(nome, nota1, nota2) {
//         this.nome = nome;
//         this.nota1 = nota1;
//         this.nota2 = nota2;
//     }


//     calcularMedia() {
//         return (this.nota1 + this.nota2) / 2;
//     }

//     foiAprovado() {
//         return this.calcularMedia() >= 7;
//     }

//     exibirAluno() {
//         console.log(`Aluno: ${this.nome} | Média: ${this.calcularMedia().toFixed(1)} | ${this.foiAprovado() ? "Aprovado" : "Reprovado"}`);
//     }
// }

// const turma = [];

// function cadastrarAluno(nome, nota1, nota2) {
//     const novoAluno = new Aluno(nome, nota1, nota2);
//     turma.push(novoAluno);
//     console.log(`Aluno ${nome} cadastrado com sucesso.`);
// }

// function listarTurma() {
//     console.log("\n--- Boletim da Turma ---");
//     turma.forEach(aluno => aluno.exibirAluno());
// }

// function mostrarAprovados() {
//     console.log("\n--- Aprovados ---");
//     const aprovados = turma.filter(aluno => aluno.foiAprovado());
//     aprovados.forEach(aluno => console.log(`${aluno.nome} - Média: ${aluno.calcularMedia().toFixed(1)}`));
// }


// cadastrarAluno("Ana", 8.5, 9.0);
// cadastrarAluno("Bruno", 5.0, 6.0);
// cadastrarAluno("Carlos", 7.0, 7.5);
// cadastrarAluno("Diana", 4.0, 9.0);

// listarTurma();
// mostrarAprovados();


// Crie um mini banco com múltiplas contas e permita transferências entre elas.

??