/*************************************************************************************
 * Objetivo: Iniciar os primeiros comandos em Node.JS
 * Autor: Gabryel Fillipe
 * Data: 29/07/2025
 * Versão: 1.0
 * ***********************************************************************************/ 

// Import da biblioteca para fazer entrada de dados via terminal
//(Iremos utilizar ela de forma provisoria)
var readline = require('readline')

//Criando um objeto de entradaDeDados para captar ou printar dados via terminal
var entradaDeDados = readline.createInterface({
    input: process.stdin, 
    output: process.stdout
})

entradaDeDados.question('Digite seu nome:', function(nome){
    var nomeUsuario = nome

    if(nomeUsuario == ''){
       console.log('Não foi possivel processar a solicitação')
    }else{
        //String()-> converte um objeto em String
        //toUpperCase() - converte o conteudo de uma String em MAIUSCULO
        console.log('O nome digitado foi: ' + String(nomeUsuario).toUpperCase())
        console.log(nome)
    }
    

    entradaDeDados.close()// Fecha a interface de entrada de dados do readline
})
/*
console.log('Aula 01 de Node.JS')

//Declarando uma variavel
var  nome = 'Gabryel'

//Exemplo de contatenação de dados (Simbolo de (+))
console.log('O nome digitado foi ' + nome)

//Exemplo de contatenação metodo reduzido
console.log(`O nome digitado foi ${nome}`)

//typeof -> permite mostrar o tipo de dado de um objeto ou variavel
console.log(typeof(nome))

*/