function sortearFruta(listaDeFrutas){

 const frutasAleatorias = Math.floor(Math.random() * listaDeFrutas.length);
 const frutaSorteada = listaDeFrutas[frutasAleatorias];

 return frutaSorteada;
}

function criarPalavraOculta(fruta){
const letras = fruta.split('');

let palavraOculta = letras.map((elemento, indice) => {


    if (indice === 0) {
        return elemento;
    } else {
        return '_';
    }
});
 return [palavraOculta, letras];
};

function atualizarPalavraOculta(palavraOculta, letras, letraDigitada) {
    const palavraAtualizada = palavraOculta.map((elemento, indice) => {
    if (letras[indice] === letraDigitada) {
        return letras[indice];
    } else {
        return palavraOculta[indice];
    }
});
return palavraAtualizada;

}
export { sortearFruta, criarPalavraOculta, atualizarPalavraOculta };

