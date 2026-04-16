const prompt = require("prompt-sync")();

// Colocar esses exercícios dentro da estrutura SWITCH CASE com um menu de opções.

console.log(`--==Menu de Opções==--`);

console.log(`1 - Contar até 100`);
console.log(`2 - Contar de 2 em 2`);
console.log(`3 - Contagem regressiva`);
console.log(`4 - Tabuada`);

let opcao = Number(prompt(`Escolha uma opção: `));

switch (opcao) {
    case 1:
        for (var cont = 1; cont <= 100; cont++) {

            console.log(cont);

        }        
        break;

    case 2:
        for (var cont = 0; cont <= 20; cont+=2) {

            console.log(cont);

        }        
        break;

    case 3:
        for (var cont = 10; cont >= 0; cont--) {

            console.log(cont);

        }        
        break;

    case 4:
        let num = Number(prompt(`Digite a tabuada desejada: `));

        var tab = num;

        console.log(`--==Tabuada==--\n`);

        if(num % 2 == 0){

            for (var cont = 1; cont <= 10; cont++) {

                console.log(`${tab} x ${cont} = ${tab * cont}`);

            }

        }else{

            for (var cont = 10; cont >= 0; cont--) {

                console.log(`${tab} x ${cont} = ${tab * cont}`);

            }
        }        
        break;

    default:
        break;
}