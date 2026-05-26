let numeros = [];
let soma = 0;

for (let i = 0; i < 8; i++) {
    let numero = parseFloat(
        prompt(`Digite o ${i + 1}º número:`));

    numeros.push(numero);

    soma += numero;}
let media = soma / numeros.length;

console.log("Média dos valores:");
console.log(media);

console.log("Valores acima da média:");

for (let i = 0; i < numeros.length; i++) {

    if (numeros[i] > media) {
        console.log(numeros[i]);
    }
}