
import entradaDados from 'readline-sync';
import listaDeFrutas from './app/dados/dados.js';
import { sortearFruta, criarPalavraOculta, atualizarPalavraOculta } from './app/funcoes/jogo.js';

console.log("\nBem-Vindo ao jogo da Forca!");

const nome = entradaDados.question("Qual o seu nome? ");

console.log(`\nOlá ${nome}, vamos começar!`);

const fruta = sortearFruta(listaDeFrutas);

let [palavraOculta, letras] = criarPalavraOculta(fruta);

console.log(palavraOculta);

let erros = 0

while (palavraOculta.includes('_')) {

    let letraDigitada = entradaDados.question("Digite uma letra: ");

    if (letraDigitada.length === 1 && /^[a-zA-Z]+$/.test(letraDigitada)) {

        if (fruta.includes(letraDigitada)) {

            console.log("Você acertou a letra!");

            palavraOculta = atualizarPalavraOculta(palavraOculta, letras, letraDigitada);


            const palavraExibida = palavraOculta.join('');
            console.log(palavraExibida);

        } else {

            console.log("Você errou a letra!");
            erros++
                if (erros === 4){
                    console.log("Atingiu limite de tentativas!")
                    console.log(`Você perdeu! a Fruta correta é ${fruta}`)
                    break
                }
        }

    } else {

        console.log("Digite apenas uma letra");

    }
}

if (!palavraOculta.includes('_') && erros <=3 ){
    console.log("Parabéns!! Você venceu.")
}
