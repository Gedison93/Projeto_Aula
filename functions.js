// Exercícios - Lógica de programação em JavaScript
// Funções:
//As partes principais são:
//function → palavra que diz ao JavaScript que você está criando uma função
//nomeDaFuncao → o nome que você dá pra ela (como o nome da receita!)
//parametro → os "ingredientes" que você passa pra função
//return → o resultado que a função devolve pra você

// 1: Crie uma função chamada saudacao que receba um nome como parâmetro
// e imprima: "Olá, {nome}! Seja bem-vindo(a)."

function saudacao(nome) {
  //console.log(`Olá, ${nome}! Seja bem-vindo(a).`);
}

saudacao("Pedro"); //todas as vezes que se cria uma funcão, ele precisa ser chamada.
saudacao("Ana");

// não se esqueça de chamar a função para poder testá-la.

// 2: Crie uma função chamada soma que receba dois números como parâmetros
// e retorne a soma entre eles.

function soma(a, b) {
  return a + b;
}

let somagem = soma(-3, 10);
//console.log(somagem);

// não se esqueça de chamar a função para poder testá-la.

// 3: Crie uma função chamada ehPar que receba um número como parâmetro
// e retorne true se o número for par, ou false se for ímpar.

function ehPar(numero) {
  //let listaNumeros = [2, 3, 33, 40, 5, 10, 6, 23];
  if (numero % 2 === 0) {
    return true;
  } else {
    return false;
  }
}
const resposta = ehPar(30);
//console.log(resposta);
// não se esqueça de chamar a função para poder testá-la.

// 4: Crie uma função chamada mediaNotas que receba um array de notas como parâmetro
// e retorne a média dessas notas.
let notas = [18, 8, 30, 10, 9];
function mediaNotas(notas) {
  const medias =
    notas.reduce((acumulador, nota) => acumulador + nota, 0) / notas.length;
  return medias;
}
let resultado = mediaNotas(notas);
//console.log(resultado);

//O método .reduce() não sabe sozinho o que fazer. Ele exige uma função que explique a operação (neste caso, somar o acumulador com a nota) e o valor inicial 0.
// não se esqueça de chamar a função para poder testá-la.

// 5: Crie uma função chamada contarLetra que receba uma string e uma letra como parâmetros
// e retorne quantas vezes essa letra aparece na string.
// Ex: contarLetra("banana", "a") → 3

function contarLetra(texto, letra) {
  let contagem = 0;

  for (let i = 0; i < texto.length; i++) {
    if (texto[i] === letra) {
      contagem++;
    }
  }

  return contagem;
}

let encontrarLetra = contarLetra(
  "pneumoultramicroscopicossilicovulcanoconióticoe",
  "o",
);
//console.log(encontrarLetra);

// não se esqueça de chamar a função para poder testá-la.

// 6: Crie uma função chamada inverterArray que receba um array como parâmetro
// e retorne um novo array com os elementos na ordem inversa.
// Não utilize o método .reverse().
// Ex: inverterArray([1, 2, 3]) → [3, 2, 1]

let numeroDecimais = [1.1, 2.29, 0.19, 8.31, 12.13];

//let segundo = [3, 2.1, 10];

function inverterArray(array) {
  const resposta = [];

  for (let i = array.length - 1; i >= 0; i--) {
    resposta.push(array[i]);
  }
  return resposta;
}
const resultadoUm = inverterArray(numeroDecimais);
//console.log(resultadoUm);

// 7: Crie uma função chamada filtrarPorInicial que receba um array de palavras e uma letra como parâmetros
// e retorne um novo array contendo apenas as palavras que começam com essa letra.
// Ex: filtrarPorInicial(["abacate", "banana", "abóbora"], "a") → ["abacate", "abóbora"]

const filtraPalavra = [
  "batata",
  "novela",
  "marmelada",
  "Nintendo",
  "banana",
  "Bailarina",
  "abelha",
  "cereja",
  "Moramgo",
  "cenoura",
  "Miranha",
  "amendoim",
  "mandioca",
  "navio",
  "Nirvana",
  "macarrão",
];

function filtrarPorInicial(palavras, letra) {
  const respostaPalavras = [];
  const letraMinuscula = letra.toLowerCase();

  for (let i = 0; i < palavras.length; i++) {
    if (palavras[i][0].toLowerCase() === letraMinuscula) {
      respostaPalavras.push(palavras[i]);
    }
  }

  return respostaPalavras;
}

let encontraPalavras = filtrarPorInicial(filtraPalavra, "n");

//console.log(encontraPalavras);

// 8: Crie uma função chamada tabuada que receba um número como parâmetro
// e imprima a tabuada desse número até 10.
// Ex: tabuada(3)
// 3 x 1 = 3
// 3 x 2 = 6
// ...
// 3 x 10 = 30
function tabuada(número) {
  for (let i = 1; i <= 10; i++) {
    let resultadoDaOperaçao = número * i;

    //console.log(resultadoDaOperaçao); // mostra somente o resultado
    //console.log(`${número} * ${i} = ${resultadoDaOperaçao}`);
  }
}
let verTabuada = tabuada(10);

// 9: Crie uma função chamada maiorValor que receba um array de números como parâmetro
// e retorne o maior valor encontrado no array.
// Não utilize Math.max().
// Ex: maiorValor([4, 7, 1, 9, 3]) → 9

let maiorValorUm = [8, 4, 20, 18, 33, 1000, 15];
//let maiorValorInicial = maiorValorUm[0]; //errado!! funciona, mas se a variavel por escrita fora da função pode causar problemas no futuro (caso use a funcão em outro codigo, por exemplo.).

function maiorValor(numeros) {
  if (numeros.length === 0) return null;
  let maiorValorInicial = numeros[0]; //correto!!
  let i = 1;

  while (i < numeros.length) {
    if (numeros[i] > maiorValorInicial) {
      maiorValorInicial = numeros[i];
    }

    i++;
  }
  return maiorValorInicial;
}

const resultaDoDoMaior = maiorValor(maiorValorUm);
//console.log(resultaDoDoMaior);

//Outra forma de faze: usar o For

function maiorValor(numeros) {
  let numeroMaior = numeros[0];

  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > numeroMaior) {
      numeroMaior = numeros[i];
    }
  }
  return numeroMaior;
}

const encontarMaiorValor = maiorValor(maiorValorUm);
//console.log(encontarMaiorValor);

// A partir daqui, utilize métodos de array para resolver os exercícios.
// Métodos em destaque: filter, map, sort, reduce, includes.

// 10: Crie uma função chamada apenasPositivos que receba um array de números
// e retorne um novo array contendo apenas os números positivos.
// Utilize filter.
// Ex: apenasPositivos([-3, 1, -7, 4, 0, 9]) → [1, 4, 9]

let numerais = [-2, 1, -5, 8, -10, 4, 6, -7, 22, 12, -11];

let resultadoPositivo = numerais.filter(function apenasPositivos(elemento) {
  return elemento > 0;
});

//console.log(resultadoPositivo);

//O .filter() retorna um novo array, por isso precisas de guardar o resultado numa variável.
//A função dentro do .filter() é chamada automaticamente para cada elemento.

// 11: Crie uma função chamada dobrarValores que receba um array de números
// e retorne um novo array com cada valor multiplicado por 2.
// Utilize map.
// Ex: dobrarValores([1, 2, 3]) → [2, 4, 6]

let multiplicarNumeros = [2, 5, 8, 10, 9];

let valorMultiplicado = multiplicarNumeros.map(function dobrarValores(num) {
  return num * 2;
});

//console.log(valorMultiplicado);

// 12: Crie uma função chamada somarTudo que receba um array de números
// e retorne a soma de todos os elementos.
// Utilize reduce.
// Ex: somarTudo([1, 2, 3, 4]) → 10

let numerosDaSoma = [10, 20, -10, 2, 3, 5];

let verSoma = numerosDaSoma.reduce(function somarTudo(acumulador, atual) {
  return acumulador + atual;
}, 0);

//console.log(verSoma);

//Forma 1 — Função declarada dentro do .reduce():
//A função é criada diretamente dentro do .reduce()
//Ela só existe naquele momento, não pode ser reutilizada em outro lugar
//Tudo fica em um único bloco

//Outra forma de fazer o exercício:

function somarTudo(acumular, atuais) {
  return acumular + atuais;
}

let verSomaUm = numerosDaSoma.reduce(somarTudo, 0);

//console.log(verSomaUm);

// Forma 2 — Função declarada separadamente:
//A função é criada fora do .reduce()
//Ela pode ser reutilizada em outros .reduce() ou qualquer outro lugar do código
//O código fica mais organizado e legível

//Pontos importantes de ambas:

//As duas produzem o mesmo resultado
//O segundo parâmetro , 0 é o valor inicial do acumulador
//O acumulador guarda o resultado parcial, e o atual é cada elemento do array

// 13: Crie uma função chamada ordenarCrescente que receba um array de números
// e retorne um novo array com os elementos em ordem crescente.
// Utilize sort.
// Ex: ordenarCrescente([5, 1, 8, 3]) → [1, 3, 5, 8]

let ordem = [4, 6, 8, 2, 9, 7, 5, 1, 3, 10];

function ordenarCrescente(numero) {
  return numero.sort((a, b) => a - b);
}
let verOrdemCrescente = ordenarCrescente(ordem);
//console.log(verOrdemCrescente);

//O que são a e b?

//O .sort() compara dois elementos do array por vez. O JavaScript chama esses dois elementos de a e b — são apenas nomes convencionais para dizer:

//a → o primeiro elemento sendo comparado
//b → o segundo elemento sendo comparado

//O que a - b significa?

//O .sort() usa o resultado da subtração para decidir a ordem:

//Se a - b for negativo → a vem antes de b
//Se a - b for positivo → b vem antes de a
//Se a - b for zero → ficam na mesma posição
//Exemplo prático:

//Imagina que o .sort() está comparando 6 e 4:

//a = 6, b = 4
//6 - 4 = 2 (positivo) → então 4 vem antes de 6 ✅

// 14: Crie uma função chamada contemProduto que receba um array de produtos e um produto como parâmetros
// e retorne true se o produto estiver no array, ou false caso contrário.
// Utilize includes.
// Ex: contemProduto(["leite", "pão", "ovo"], "pão") → true
let produtosItens = [
  "melão",
  "abacaxi",
  "melancia",
  "banana",
  "açaí",
  "maçã",
  "uva",
];

function contemProduto(produtos, produto) {
  return produtos.includes(produto);
}
//console.log(contemProduto(produtosItens, "manga"));

//O método .includes()
//Verifica se um elemento existe dentro de um array
//Retorna true se encontrar, e false se não encontrar
//É case-sensitive, ou seja, diferencia letras maiúsculas de minúsculas
//Você conseguiu resolver o exercício sem precisar de if/else, usando o retorno direto do .includes() — isso é uma boa prática!

// 15: Crie uma função chamada precoTotal que receba um array de objetos no seguinte formato:
// { nome: "produto", preco: 10 }
// e retorne o preço total de todos os produtos.
// Utilize reduce.
// Ex: precoTotal([{ nome: "leite", preco: 5 }, { nome: "pão", preco: 3 }]) → 8
let precoItens = [
  { nome: "bermuda", preço: 2.2 },
  { nome: "banana", preço: 3 },
  { nome: "manga", preço: 4.5 },
  { nome: "abacate", preço: 60 },
  { nome: "castanha", preço: 10 },
  { nome: "maçã", preço: 7 },
  { nome: "uva", preço: 60 },
];

let verPreco = precoItens.reduce(function preçoTotal(acumuladores, total) {
  return acumuladores + total.preço;
}, 0);

//console.log(verPreco);

//outra forma
function precoTotal(arrayDeProdutos) {
  return arrayDeProdutos.reduce(function (acumulad, produtosAtual) {
    return acumulad + produtosAtual.preço;
  }, 0);
}
let verPrecoTotal = precoTotal(precoItens);
//console.log(verPrecoTotal);

// 16: Crie uma função chamada apenasNomesMaiusculos que receba um array de nomes
// e retorne um novo array com todos os nomes em letras maiúsculas.
// Utilize map.
// Ex: apenasNomesMaiusculos(["ana", "carlos", "julia"]) → ["ANA", "CARLOS", "JULIA"]
let nomeLetraMinusculas = ["maria", "paula", "erica", "viviane", "laura"];

function apenasNomesMaiusculos(nomes) {
  return nomes.map((nome) => nome.toUpperCase());
}

let verListaNomesMaiusculas = apenasNomesMaiusculos(nomeLetraMinusculas);
//console.log(verListaNomesMaiusculas);

//Pensa no .map() funcionando assim:
//Pega o array nomes (a lista toda)
//Para cada item, chama esse item de nome
//Aplica .toUpperCase() nesse nome
//Retorna um novo array com os resultados.

//A arrow function usa => (a "seta") no lugar da palavra function.
//quando o corpo da função tem apenas uma linha, você pode simplificar ainda mais:
//as chaves {} e o return são opcionais — o resultado da expressão já é retornado automaticamente!

// 17: Crie uma função chamada clientesComProduto que receba um array de objetos no seguinte formato:
// { cliente: "nome", produtos: ["produto1", "produto2"] }
// e retorne apenas os objetos cujos clientes compraram um produto específico passado como parâmetro.
// Utilize filter e includes.
// Ex: clientesComProduto(dados, "leite") → [{ cliente: "João", produtos: ["leite", "pão"] }]
const dados = [
  { cliente: "João", produtos: ["leite", "pão", "manteiga"] },
  { cliente: "Maria", produtos: ["arroz", "feijão"] },
  { cliente: "Ana", produtos: ["leite", "arroz"] },
  { cliente: "Pedro", produtos: ["queijo", "macarrão"] },
  { cliente: "Laura", produtos: ["alface", "cenoura", "vinagre"] },
  { cliente: "Paulo", produtos: ["ovos", "batata-doce", "bife de frango"] },
];

const clientesComProduto = (clientes, produto) => {
  return clientes.filter((cliente) => cliente.produtos.includes(produto));
};

//console.log(clientesComProduto(dados, "queijo"));

//clientes.filter(...) — percorre a lista e mantém apenas os itens que correspondem a uma condição
//cliente.produtos.includes(produto) — verifica se um produto específico existe na lista de produtos do cliente.

//outra forma:

function clientesComProdutoVersao(names, produt) {
  return names.filter((name) => name.produtos.includes(produt));
}

//console.log(clientesComProdutoVersao(dados, "ovos"));

// 18: Crie uma função chamada rankingNotas que receba um array de objetos no seguinte formato:
// { nome: "aluno", nota: 8 }
// e retorne o array ordenado da maior para a menor nota.
// Utilize sort.
// Ex: rankingNotas([{ nome: "Ana", nota: 7 }, { nome: "Pedro", nota: 9 }])
// → [{ nome: "Pedro", nota: 9 }, { nome: "Ana", nota: 7 }]
const listaComNotas = [
  { nome: "João", nota: 8 },
  { nome: "Maria", nota: 10 },
  { nome: "Ana", nota: 7.5 },
  { nome: "Pedro", nota: 9.0 },
  { nome: "Laura", nota: 9.5 },
  { nome: "Paulo", nota: 8.5 },
];

function rankingNotas(alunos) {
  return alunos.sort((a, b) => b.nota - a.nota);
}

//console.log(rankingNotas(listaComNotas));

// 19: Crie uma função chamada resumoCarrinho que receba um array de objetos no seguinte formato:
// { nome: "produto", preco: 10, quantidade: 2 }
// e retorne um novo array com o nome de cada produto e o subtotal (preco * quantidade).
// Utilize map.
// Ex: resumoCarrinho([{ nome: "leite", preco: 5, quantidade: 3 }])
// → [{ nome: "leite", subtotal: 15 }]

const listaDeProdutos = [
  { nome: "carne", preco: 18, quantidade: 4 },
  { nome: "peixe", preco: 16, quantidade: 5 },
  { nome: "sopa", preco: 5, quantidade: 2 },
  { nome: "banana", preco: 9, quantidade: 10 },
  { nome: "uvas", preco: 12, quantidade: 20 },
  { nome: "legumes", preco: 8, quantidade: 3 },
];

let produtosSubtotal = listaDeProdutos.map(function resumoCarrinho(produtos) {
  return {
    nome: produtos.nome,
    subtotal: produtos.preco * produtos.quantidade,
  };
});
//console.log(produtosSubtotal);

//Outra versão:

function resumoCarrinho(objetos) {
  return objetos.map((item) => ({
    nome: item.nome,
    subtotal: item.preco * item.quantidade,
  }));
}
//console.log(resumoCarrinho(listaDeProdutos));

// 20: Crie uma função chamada relatorioVendas que receba um array de objetos no seguinte formato:
// { vendedor: "nome", vendas: [10, 20, 30] }
// e retorne um novo array com o nome de cada vendedor e o total de suas vendas.
// Utilize map e reduce.
// Ex: relatorioVendas([{ vendedor: "Ana", vendas: [10, 20, 30] }])
// → [{ vendedor: "Ana", total: 60 }]
const listaDeVendas = [
  { vendedor: "João", vendas: [8, 10, 7] },
  { vendedor: "Maria", vendas: [10, 19, 6] },
  { vendedor: "Ana", vendas: [7, 12, 11] },
  { vendedor: "Pedro", vendas: [9, 15, 7] },
  { vendedor: "Laura", vendas: [9, 13, 8] },
  { vendedor: "Paulo", vendas: [8, 10, 12] },
];
function relatorioVendas(objetos) {
  return objetos.map((item) => {
    const totalVendas = item.vendas.reduce(
      (acumulador, valorAtual) => acumulador + valorAtual,
      0,
    );
    return {
      vendedor: item.vendedor,
      total: totalVendas,
    };
  });
}

console.log(relatorioVendas(listaDeVendas));
