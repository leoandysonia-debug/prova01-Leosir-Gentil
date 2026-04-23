const prompt = require('prompt-sync') ()

let lista = [2,10,8,80,42,26]

let numerosINTEIROS = 0

for (let b= 0; b < lista.length; b++){
    if(lista[b] % 2 !== 0) {
        numerosINTEIROS ++ ;
    }
    
}
console.log(`a quantidade de numeros INTEIROS foi ${numerosINTEIROS}`)











