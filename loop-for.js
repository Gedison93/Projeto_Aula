// Exercícios - Lógica de programação em JavaScript
// Arrays:
// 1: Crie um algoritmo que, ao declararmos um array com o nome de três amigos, imprima:
// o nome do primeiro amigo
// o nome do segundo amigo
// o nome do terceiro amigo
const declaraçao = ["lucas", "Pedro", "Emanuel"];
let amigos = 0;
//console.log(declaraçao[0]);

for (let i = 0; i < declaraçao.length; i++) {
  //console.log(i);
  //console.log(declaraçao[i]);
}

//i =  indice é uma referencia ao indice de um array.

// 2: Dado o seguinte array:
// const animais = ["foca", "golfinho", "leão", "tartaruga"]
// Crie um algoritmo que imprima o primeiro e o último item do array.

const animais = ["foca", "golfinho", "leão", "tartaruga", "cavalo"];
let imprime = 0;

for (let i = 0; i < animais.length; i++) {
  if (i === 0 || i === 4) {
    //console.log(animais[i]);
  }
  //console.log(i);
  //console.log(animais[i]);
}

// 3: Crie um array que contenha um valor do tipo string, um valor do tipo number (real),
// um valor do tipo number (inteiro) e um valor do tipo boolean.
// Imprima cada um desses valores separadamente.
const tipoString = "mercadoria";
const numberReal = 2.3;
let numberInteiro = 23;
let tipoBoolean = true;

//console.log(tipoString);
//console.log(numberReal);
//console.log(numberInteiro);
//console.log(tipoBoolean);

//outra forma de fazer o exercicios!

const tipoValores = ["mercadoria", 2.3, 23, true];
for (let i = 0; i < tipoValores.length; i++) {
  //console.log(tipoValores[i]);
}

//outra forma!
for (const valor of tipoValores) {
  //console.log(valor);
}
// 4: Crie um algoritmo que lê um array contendo as notas bimestrais de um estudante e imprime
// a média das notas desse estudante.

const notasBimestrais = [8.5, 9.0, 10, 7.5, 8.0];
let soma = 0;
for (let i = 0; i < notasBimestrais.length; i++) {
  soma += notasBimestrais[i];
  //console.log(notasBimestrais);
}
const media = soma / notasBimestrais.length; //(calcula da média)
//console.log("a média é:" + media.toFixed(1));

//O toFixed() é um método do JavaScript usado para formatar números decimais (com ponto flutuante), controlando a quantidade de casas após a vírgula.

// 5: Dado o seguinte array:
// const produtos = ["aveia", "maçã", "uva", "abobora", "leite", "pão", "sabonete", "desodorante", "amaciante", "chuveiro"]
// Crie um algoritmo que ao receber esse array imprima os itens que iniciam com a letra "a".

const produtos = [
  "aveia",
  "maçã",
  "uva",
  "abobora",
  "leite",
  "pão",
  "sabonete",
  "desodorante",
  "amaciante",
  "chuveiro",
  "Ameixa",
  "Abacate",
  "Amendoim",
];

let itensLetra = "a";

for (let i = 0; i < produtos.length; i++) {
  if (produtos[i][0].toLowerCase() === itensLetra) {
    //console.log(produtos[i]);
  }
}

// 6: Crie um algoritmo que ao receber dois arrays:
// const clientes = ["João", "Daniel", "Larissa", "Mariana", "Julia", "Luana", "Gustavo", "Luiz"]
// const produtos = ["molho de tomate", "cenoura", "macarrão", "salame", "lâmpada", "água sanitária", "refrigerante", "suco"]
// Imprima os valores no seguinte formato:
// O cliente {cliente} comprou este produto: {produto}

const clientes = [
  "João",
  "Daniel",
  "Larissa",
  "Mariana",
  "Julia",
  "Luana",
  "Gustavo",
  "Luiz",
];

const produtosMercado = [
  "molho de tomate",
  "cenoura",
  "macarrão",
  "salame",
  "lâmpada",
  "água sanitária",
  "refrigerante",
  "suco",
];

for (let i = 0; i < clientes.length && i < produtosMercado.length; i++) {
  //console.log(`O cliente ${clientes[i]} comprou este produto: ${produtosMercado[i]}`,);
}

// 7: Crie um algoritmo que ao receber um array imprima todos os itens que contenham uma letra determinada por você.

let letraDeterminada = "s";

const palavraDiversas = [
  "pedra",
  " laranja",
  "chapéu",
  "Amazonas",
  "Festival",
  "filmes",
  "Musicas",
  "mar",
  "dinheiro",
  "Café",
];

for (let i = 0; i < palavraDiversas.length; i++) {
  if (
    palavraDiversas[i].toLowerCase().includes(letraDeterminada.toLowerCase())
  ) {
    // console.log(palavraDiversas[i]);
  }
}

//outra opção
palavraDiversas.forEach((item) => {
  if (item.toLowerCase().includes(letraDeterminada.toLowerCase())) {
    //console.log(item);
  }
});
// O i é o índice que você usa para acessar cada posição do array.Agora, no forEach, ele já faz esse trabalho de percorrer o array automaticamente para você! O item é o parâmetro da função que recebe cada elemento diretamente, sem precisar de índice.

// 8: Crie um algoritmo que ao receber um número calcule a tabuada deste número até 10 e exiba cada uma das multiplicações no terminal.
// Ex: numero = 3
// 3 x 1 = 3
// 3 x 2 = 6
// 3 x 3 = 9
// 3 x 4 = 12
// 3 x 5 = 15
// 3 x 6 = 18
// 3 x 7 = 21
// 3 x 8 = 24
// 3 x 9 = 27
// 3 x 10 = 30

const numeroCalculo = 8;

for (let i = 1; i <= 10; i++) {
  let resultado = numeroCalculo * i;
  console.log(`${numeroCalculo} * ${i} = ${resultado}`);
}

//outra forma para mostrar a tabuada completa
for (let i = 1; i <= 10; i++) {
  for (let j = 1; j <= 10; j++) {
    let resultado = i * j;
    //console.log(`${i} * ${j} = ${resultado}`);
  }
  //console.log(" ");
}

// 9: Imprima todos os números ímpares em um array.
// Crie um array com números de 1 a 20. Imprima apenas os números ímpares desse array utilizando um loop for.

const number = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

for (let i = 0; i < number.length; i++) {
  if (number[i] % 2 === 1) {
    //console.log(number[i]);
  }
}
// 10: Crie um array e faça a soma de todos os seus elementos.
// Crie um array com números inteiros e calcule a soma de todos os seus elementos. Utilize o loop for para percorrer o array e somar os valores.

const inteiroNumeros = [20, 40, 80, 19, 11, 15];
let calculo = 0;

for (let i = 0; i < inteiroNumeros.length; i++) {
  calculo = calculo + inteiroNumeros[i];
  //console.log(calculo);
}
//let calculo = 0 → zera a balança
//calculo = calculo + inteiroNumeros[i] → vai colocando os pesos (números) um a um
//console.log(calculo) → lê o resultado final da balança
