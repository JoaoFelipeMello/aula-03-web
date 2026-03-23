//tipos primitivos
var boolean = false;
console.log(`A varialvel ${boolean} tem o tipo ${typeof(boolean)}`);

var numero = 1;
console.log(`A varialvel ${numero} tem o tipo ${typeof(numero)}`);
var num;
num = 2;


// var; //variavel global ou local - valor inicial pode ser nulo
// let; //variavel local - valor inicial pode ser nulo
// const; //varialvel local - valor inicial é obricatorio 

var nome = 'Lucas'
function nomeDafuncao(){
    var sobrenome = 'Sousa';
    console.log(sobrenome);
}
console.log(nome);
nomeDafuncao();

//operadores de comparação
var comparacao = '0' == 0;
console.log(comparacao);

var comparacaoIdentica = '0' === 0;
console.log(comparacaoIdentica)

//operadores aritmeticos
//+,-,/,*,%,**
var mult = 5 * 6;
console.log(mult);

var divisao = 15 / 3;
console.log(divisao);

//operadores relacionais
//<,>, >=, <=, =!
var maiorOuigual = 5 >= 10;
console.log(maiorOuigual);

var diferente = 8 != 7;
console.log(diferente);

//operadores logicos
//&& - AND, || - OR, ! - NOT
var e = true && true;
console.log(e);

var ou = true || false;
console.log(ou);

var nao = !true;
console.log(nao);