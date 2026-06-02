// Exercícios - Lógica de programação em JavaScript
// Funções:

// 1: Crie uma função chamada saudacao que receba um nome como parâmetro
// e imprima: "Olá, {nome}! Seja bem-vindo(a)."

function saudacao(nome) {
  // escreva aqui sua função
}

// não se esqueça de chamar a função para poder testá-la.


// 2: Crie uma função chamada soma que receba dois números como parâmetros
// e retorne a soma entre eles.

function soma(a, b) {
  // escreva aqui sua função
}

// não se esqueça de chamar a função para poder testá-la.


// 3: Crie uma função chamada ehPar que receba um número como parâmetro
// e retorne true se o número for par, ou false se for ímpar.

function ehPar(numero) {
  // escreva aqui sua função
}

// não se esqueça de chamar a função para poder testá-la.


// 4: Crie uma função chamada mediaNotas que receba um array de notas como parâmetro
// e retorne a média dessas notas.

function mediaNotas(notas) {
  // escreva aqui sua função
}

// não se esqueça de chamar a função para poder testá-la.


// 5: Crie uma função chamada contarLetra que receba uma string e uma letra como parâmetros
// e retorne quantas vezes essa letra aparece na string.
// Ex: contarLetra("banana", "a") → 3

function contarLetra(texto, letra) {
  // escreva aqui sua função
}

// não se esqueça de chamar a função para poder testá-la.


// 6: Crie uma função chamada inverterArray que receba um array como parâmetro
// e retorne um novo array com os elementos na ordem inversa.
// Não utilize o método .reverse().
// Ex: inverterArray([1, 2, 3]) → [3, 2, 1]

// 7: Crie uma função chamada filtrarPorInicial que receba um array de palavras e uma letra como parâmetros
// e retorne um novo array contendo apenas as palavras que começam com essa letra.
// Ex: filtrarPorInicial(["abacate", "banana", "abóbora"], "a") → ["abacate", "abóbora"]

// 8: Crie uma função chamada tabuada que receba um número como parâmetro
// e imprima a tabuada desse número até 10.
// Ex: tabuada(3)
// 3 x 1 = 3
// 3 x 2 = 6
// ...
// 3 x 10 = 30

// 9: Crie uma função chamada maiorValor que receba um array de números como parâmetro
// e retorne o maior valor encontrado no array.
// Não utilize Math.max().
// Ex: maiorValor([4, 7, 1, 9, 3]) → 9


// A partir daqui, utilize métodos de array para resolver os exercícios.
// Métodos em destaque: filter, map, sort, reduce, includes.


// 10: Crie uma função chamada apenasPositivos que receba um array de números
// e retorne um novo array contendo apenas os números positivos.
// Utilize filter.
// Ex: apenasPositivos([-3, 1, -7, 4, 0, 9]) → [1, 4, 9]

// 11: Crie uma função chamada dobrarValores que receba um array de números
// e retorne um novo array com cada valor multiplicado por 2.
// Utilize map.
// Ex: dobrarValores([1, 2, 3]) → [2, 4, 6]

// 12: Crie uma função chamada somarTudo que receba um array de números
// e retorne a soma de todos os elementos.
// Utilize reduce.
// Ex: somarTudo([1, 2, 3, 4]) → 10

// 13: Crie uma função chamada ordenarCrescente que receba um array de números
// e retorne um novo array com os elementos em ordem crescente.
// Utilize sort.
// Ex: ordenarCrescente([5, 1, 8, 3]) → [1, 3, 5, 8]

// 14: Crie uma função chamada contemProduto que receba um array de produtos e um produto como parâmetros
// e retorne true se o produto estiver no array, ou false caso contrário.
// Utilize includes.
// Ex: contemProduto(["leite", "pão", "ovo"], "pão") → true

// 15: Crie uma função chamada precoTotal que receba um array de objetos no seguinte formato:
// { nome: "produto", preco: 10 }
// e retorne o preço total de todos os produtos.
// Utilize reduce.
// Ex: precoTotal([{ nome: "leite", preco: 5 }, { nome: "pão", preco: 3 }]) → 8

// 16: Crie uma função chamada apenasNomesMaiusculos que receba um array de nomes
// e retorne um novo array com todos os nomes em letras maiúsculas.
// Utilize map.
// Ex: apenasNomesMaiusculos(["ana", "carlos", "julia"]) → ["ANA", "CARLOS", "JULIA"]

// 17: Crie uma função chamada clientesComProduto que receba um array de objetos no seguinte formato:
// { cliente: "nome", produtos: ["produto1", "produto2"] }
// e retorne apenas os objetos cujos clientes compraram um produto específico passado como parâmetro.
// Utilize filter e includes.
// Ex: clientesComProduto(dados, "leite") → [{ cliente: "João", produtos: ["leite", "pão"] }]

// 18: Crie uma função chamada rankingNotas que receba um array de objetos no seguinte formato:
// { nome: "aluno", nota: 8 }
// e retorne o array ordenado da maior para a menor nota.
// Utilize sort.
// Ex: rankingNotas([{ nome: "Ana", nota: 7 }, { nome: "Pedro", nota: 9 }])
// → [{ nome: "Pedro", nota: 9 }, { nome: "Ana", nota: 7 }]

// 19: Crie uma função chamada resumoCarrinho que receba um array de objetos no seguinte formato:
// { nome: "produto", preco: 10, quantidade: 2 }
// e retorne um novo array com o nome de cada produto e o subtotal (preco * quantidade).
// Utilize map.
// Ex: resumoCarrinho([{ nome: "leite", preco: 5, quantidade: 3 }])
// → [{ nome: "leite", subtotal: 15 }]

// 20: Crie uma função chamada relatorioVendas que receba um array de objetos no seguinte formato:
// { vendedor: "nome", vendas: [10, 20, 30] }
// e retorne um novo array com o nome de cada vendedor e o total de suas vendas.
// Utilize map e reduce.
// Ex: relatorioVendas([{ vendedor: "Ana", vendas: [10, 20, 30] }])
// → [{ vendedor: "Ana", total: 60 }]