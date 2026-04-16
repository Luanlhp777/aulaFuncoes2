const prompt = require("prompt-sync")();

let num = Number(prompt(`Digite a tabuada desejada: `));

if(num % 2 == 0){
    
    TabuadaDecrescente()

}else{

    TabuadaCrescente()
    
}

function TabuadaDecrescente() {
        console.log("\nTabuada Decrescente (Número Par)")
        for (let cont = 10; cont >= 1; cont--) {
        console.log(num + " x " + cont + " = " + (num * cont));
    }   
}

function TabuadaCrescente() {
        console.log("\nTabuada Crecrescente (Número Ímpar)")
        for (let cont = 1; cont <= 10; cont++) {
        console.log(num + " x " + cont + " = " + (num * cont));
    }
}