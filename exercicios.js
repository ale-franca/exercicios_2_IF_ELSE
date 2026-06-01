//se o valor for menor que 756,5 ele estará "isento", senão receberá a "taxa de 10%"
/*usamos o valor de menor 
alert("Se o valor do seu salario for menor que 756,5 ele estará isento, senão receberá a taxa de 10%")

let valor = Number(prompt("digite o valor do seu salario"))

if (valor <= 756.5){
    alert("Isento")
} else {
    alert("Taxa de 10%")
}
*/

//se a primeira cor for diferente da segunda cor então é um resultado "falso", senão será "verdadeiro"

/*
alert("Se a primeira cor que você escolher for diferente da segunda cor que você escolheu, então é um resultado falso, senão será verdadeiro")

let cor_1 = (prompt("digite seu cor favorita"))
let cor_2 = (prompt("digite uma cor que você não gosta"))

if (cor_1 != cor_2){
    alert("falso")
} else{
    alert("verdadeiro")
}
*/
/*
//Se o valor menor ou igual a 50, ele será um valor "baixo", senão o valor será multiplicado por 100.

//estamos calculando o menor ou igual ao número e multiplicando o "se não", que é o ELSE

alert("Se o valor menor ou igual a 50, ele será um valor baixo, senão o valor será multiplicado por 100.")
let valor = Number(prompt("Digite o valor do seu salário"))

if (valor <= 50){
    alert("O valor do seu salário é BAIXO")
} else{
    alert(valor * 100)
}
*/

//Se o nome for Alice "acertou", senão exiba "errou"

let nomeDois = (prompt("Adivinhe qual é o meu nome"))
const nome = "Alice"


if (nomeDois == nome){
    alert("ACERTOU!!!")
} else{
    alert("ERROU!!")
}