let nomes = [];
let idades = [];

for (let i = 0; i < 9; i++) {

    let nome = prompt(`Digite o nome da ${i + 1}ª pessoa:`);
    let idade = parseInt(
        prompt(`Digite a idade da ${i + 1}ª pessoa:`));

    nomes.push(nome);
    idades.push(idade);
}

console.log("Pessoas menores de idade:");

for (let i = 0; i < nomes.length; i++) {

    if (idades[i] < 18) {

        console.log(
            `${nomes[i]} - ${idades[i]} anos`
        );
    }
}
``
