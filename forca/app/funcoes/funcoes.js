
import entradaDados from 'readline-sync'
import listaDeFrutas from '../dados/dados'

console.log ("\nBem-Vindo ao jogo da Forca!");

const nome = entradaDados.question("Qual o seu nome?");

console.log(`Olá ${nome}, vamos começar!`);

const frutasAleatorias = Math.floor(Math.random() * listaDeFrutas.length);
const frutaSorteada = listaDeFrutas[frutasAleatorias];

console.log(frutaSorteada);

const fruta = frutaSorteada;
console.log(fruta.length)

const letras = fruta.split('');

let palavraOculta = letras.map((elemento, indice) => {
    console.log(elemento, indice);
    
    if (indice === 0) {
    return elemento
} else {
    return '_';
}
});


const palavra = palavraOculta.join('')

let letraDigitada = entradaDados.question("Digite uma letra: ")

if(letraDigitada.length ===1 && /^[a-zA-Z]+$/.test(letraDigitada)) {
    console.log("Entrada valida!")
 
    if (fruta.includes(letraDigitada)) {
    console.log("Você acertou a letra!");
} else {
    console.log("Você errou a letra!");
}
    
} else {
    console.log("Digite apenas uma letra")
};

const palavraAtualizada = palavraOculta.map((elemento, indice) => {
    console.log(elemento, indice)

    if(letras[indice] === letraDigitada) {
        return letras[indice]
    } else {
        return palavraOculta[indice]
    }
});

const palavraExibida = palavraAtualizada.join('')
console.log(palavraExibida)