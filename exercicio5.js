const prompt = require("prompt-sync")();

function exibirMenu() {
    console.log(`\n--==Menu de Opções==--`);
    console.log(`1 - Contar até 100`);
    console.log(`2 - Contar de 2 em 2`);
    console.log(`3 - Contagem regressiva`);
    console.log(`4 - Tabuada`);
    console.log(`5 - Sair`);
};

function contarAte100() {
    for (var cont = 1; cont <= 100; cont++) {

        console.log(cont);
    }
}

function contarDe2em2() {
    for (var cont = 0; cont <= 20; cont += 2) {

        console.log(cont);
    }
}

function contagemRegressiva() {
    for (var cont = 10; cont >= 0; cont--) {

        console.log(cont);
    }
}

function tabuada() {
    let num = Number(prompt(`Digite a tabuada desejada: `));

    var tab = num;

    console.log(`--==Tabuada==--\n`);

    if (num % 2 == 0) {

        for (var cont = 1; cont <= 10; cont++) {
            console.log(`${tab} x ${cont} = ${tab * cont}`);
        }

    } else {

        for (var cont = 10; cont >= 0; cont--) {
            console.log(`${tab} x ${cont} = ${tab * cont}`);
        }
    }
}

function principal() {

    let opcao;

    do {
        exibirMenu();

        opcao = parseInt(prompt(`Escolha uma opção: `));

        switch (opcao) {
            case 1:
                contarAte100();
                break;

            case 2:
                contarDe2em2();
                break;

            case 3:
                contagemRegressiva();
                break;

            case 4:
                tabuada();
                break;

            case 5:
                console.log("Saindo...")
                break;

            default:
                console.log("Opção inválida! ");
        }
    } while (opcao !== 5);
}

principal();