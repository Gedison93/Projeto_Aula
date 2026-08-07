// Exercícios - Laços de Repetição: while

// 1: Escreva um programa que recebe um número inteiro do usuário e então conte de volta desse número até 1, imprimindo cada um dos números entre o valor recebido e 1.
let number = 1;
while (number <= 6) {
  //console.log("Numero:", number);
  number++;
}

// 2: Crie um algoritmo que recebe um número, faz o somatório de todos os valores até este número e exibe o somatório final no terminal.
// Ex: n = 3  o resultado deverá ser 6 (1 + 2 + 3)
let valorFinal = 9;
let valorInicial = 2;
let soma = 0;

while (valorInicial <= valorFinal) {
  soma = soma + valorInicial;
  valorInicial = valorInicial + 1;
}

//console.log("o resoltado da soma é: " + soma);

// 3: Dado um array fixo de tentativas, ex: let attempts = ["1234", "senha", "abc123", "correta"], e a senha certa sendo "correta", use um while para percorrer o array tentativa por tentativa até encontrar a senha certa (ou acabarem as tentativas)
let attempts = ["correta", "1234", "senha", "abc123"];
const senhaCerta = "correta";
let tentativa = 0;

while (tentativa < attempts.length) {
  if (attempts[tentativa] === senhaCerta) {
    break;
  }

  //console.log(attempts[tentativa]);

  tentativa++;
}

//console.log(tentativa);

// 4: Escreva um programa que encontre e imprima no terminal todos os números pares entre 0 e 40, usando um while para percorrer o intervalo.
let numeroInicial = 0;
const numeroFinal = 40;
while (numeroInicial <= numeroFinal) {
  if (numeroInicial % 2 === 0) {
    // console.log(numeroInicial);
  }

  numeroInicial++;
}

//numeroInicial = numeroInicial + 1
// um numero par é aquele que a divisão pelo numero 2 tem resto igual a 0

//4.1: Numeros impares:
// Escreva um programa que encontre e imprima todos os números impares entre 0 e 40,
// usando um while para percorrer o intervalo.

let imprimirInicial = 0;
const imprimirFinal = 40;
while (imprimirInicial <= imprimirFinal) {
  if (imprimirInicial % 2 !== 0) {
    //console.log(imprimirInicial);
  }
  imprimirInicial = imprimirInicial + 1;
}

// 5: Escreva um programa que conte o número de vogais em uma palavra fornecida pelo usuário.
const vogais = ["a", "e", "i", "o", "u"];
let palavra = "formigueiro";
let letra = 0;
let somaVogais = 0;

while (letra < palavra.length) {
  //console.log(palavra[letra]);
  if (vogais.includes(palavra[letra])) {
    somaVogais++;
    //console.log("É vogal");
  }

  letra++;
}
//console.log(somaVogais);

// outra versao da atividade!

const vogalAlfabeto = ["A", "E", "I", "O", "U"];
let palavraUsuario = "europeanbook";
let encontraLetras = 0;
let somaVogal = 0;

while (encontraLetras < palavraUsuario.length) {
  //console.log(palavraUsuario[encontraLetras]);
  let letraAtual = palavraUsuario[encontraLetras].toUpperCase();
  //console.log(letraAtual);
  if (vogalAlfabeto.includes(letraAtual)) {
    somaVogal++;
    //console.log(`Ésta letra "${letraAtual[encontraLetras]}" é goval`);
  }
  encontraLetras++;
}
//console.log(`Total de vogais: ${somaVogal}`);

//.toUpperCase()= Transforma a letra  em MAIÚSCULA!
//.toLowerCase() = Transforma a letra atual em minusculo!

// 6: Considere o seguinte array:
// const livros = [
//   "O Pequeno Príncipe",
//   "Dom Quixote",
//   "Cem Anos de Solidão",
//   "1984",
//   "Orgulho e Preconceito",
//   "O Senhor dos Anéis",
//   "Harry Potter e a Pedra Filosofal",
//   "A Menina que Roubava Livros",
//   "Crime e Castigo",
//   "As Crônicas de Nárnia"
// ]
// Escreva um programa que filtra os livros a partir de uma letra fornecida como entrada pelo usuário.
// Por exemplo, caso o usuário digite a letra "a", todos os livros que contenham a letra "a" devem aparecer no resultado final.
const entrada = "p";

const livros = [
  "O Pequeno Príncipe",
  "Dom Quixote",
  "Cem Anos de Solidão",
  "1984",
  "Orgulho e Preconceito",
  "O Senhor dos Anéis",
  "Harry Potter e a Pedra Filosofal",
  "A Menina que Roubava Livros",
  "Crime e Castigo",
  "As Crônicas de Nárnia",
];

let livroComP = [];
let i = 0;

while (i < livros.length) {
  const titulolivro = livros[i];

  if (titulolivro.toLowerCase().includes(entrada.toLowerCase())) {
    livroComP.push(titulolivro);
  }
  i++;
}
//console.log(livroComP);

// 7: Escreva um algoritmo que recebe como entrada um produto, armazena essa informação num array e pergunta ao usuário se ele deseja adicionar novos itens a esse array. Quando o usuário não desejar mais adicionar itens, os itens adicionados devem ser impressos no terminal em forma de lista.

let produto = ["colar", "sapatos", "camiseta"];
const cliente = "Laura";

//while (produto) {}
//console.log(`Desseja adicionar novos itens ${cliente}`);
