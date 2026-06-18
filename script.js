// Escreva um programa que recebe 3 notas, calcule a média e se média >7 = Aprovado, abaixo e reprovado.

let nome = prompt("Qual seu nome?");
let nota1 = parseFloat (prompt("Digite a nota 1"));
let nota2 = parseFloat (prompt("Digite a nota 2"));
let nota3 = parseFloat (prompt("Digite a nota 3"));
let media = (nota1+nota2+nota3) / 3;


if (media > 7){
    alert(`Parabéns ${nome} você foi aprovado. Sua Nota é: ${media}`);
} else {
    alert(`${nome} você foi reprovado. Sua Nota é: ${media}`);
}
