// Exercício 1: Escreva um programa que recebe dois números como entrada e imprime o maior deles.
const number1 = 200;
const number2 = 100;
//se = if  else = se não
if (number1 > number2) {
  // console.log(number1);
} else {
  //console.log(number2);
}

// Exercício 2: Crie um programa que recebe uma string e verifica se a primeira letra é vogal.
let string = "eclara";
const primeiraLetra = string[0];
//console.log(primeiraLetra);
// || = ou
if (
  primeiraLetra === "a" ||
  primeiraLetra === "e" ||
  primeiraLetra === "i" ||
  primeiraLetra === "o" ||
  primeiraLetra === "u"
) {
  //console.log("É vogal");
} else {
  //console.log("Não é vogal");
}

// Exercício 3: Escreva um programa que solicita a idade do usuário e determina se ele é elegível para votar (18 anos ou mais).
const idade = 23;
if (idade >= 18) {
  //console.log("você pode dirigir");
} else {
  //console.log("você não pode dirigir");
}
// Exercício 4: Crie um programa que recebe uma string como entrada e verifica se ela começa com a letra 'A'. Imprima "Começa com A" se for verdadeiro, caso contrário, imprima "Não começa com A".
let strings = "cmarelo";
const stringsPrimeiraLetra = strings[0];
if (stringsPrimeiraLetra === "A") {
  // console.log("começa com A");
} else {
  //console.log("não começa com A");
}
// Exercício 5: Escreva um programa que solicita ao usuário uma senha. Se a senha for "12345", imprima "Acesso concedido"; caso contrário, imprima "Acesso negado".
let senhaCorreta = "12345";
const senha = "23567";

if (senha === senhaCorreta) {
  //console.log("Acesso concedido");
} else {
  // console.log("Acesso negado");
}

// Exercício 6: Crie um programa que determina se um ano dado é bissexto. Um ano bissexto é divisível por 4, mas não é divisível por 100, a menos que também seja divisível por 400.
let ano = 600;
if (ano % 4 === 0 && ano % 100 !== 0) {
  //console.log("É ano Bissexto");
} else if (ano % 400 === 0) {
  //console.log("É ano Bissexto");
} else {
  // console.log("Não é ano bissexto");
}
//console.log(ano % 4);

// Exercício 7: Crie um programa que recebe como entrada a altura, profissão e nome de um individuo e:
// Se o nome for Alice e a altura for 169, exiba a mensagem: "Suspeito encontrado"
// Se o nome for Douglas ou Rafael e a profissão começar com a letra C, exiba a mensagem: "Suspeito encontrado"
// Se o nome encontrado for Thiago e a profissão for 'Professor', exiba mensagem: Suspeito encontrado!

const altura = 160;
const profissão = "ProFessor";
const nome = "Thiago";

if (nome === "Alice" && altura === 169) {
  // console.log("Suspeito encontrado");
} else if ((nome === "Douglas" || nome === "Rafael") && profissão[0] === "c") {
  //console.log("Suspeito encontrado");
} else if (nome === "Thiago" && profissão.toLowerCase() === "professor") {
  //console.log("Suspeito encontrado");
} else {
  //console.log("Nao encontrdo");
}
// toLowerCase: transforma todas as letras de strings em minúsculas.
