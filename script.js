let nome = prompt('Qual seu nome');
console.log(nome);

// emoçoes - (felicidade,tristeza,neutro)
// Façam um prompt perguntando a emoção do usuário,com isso,usando switch/case,mostrem uma mensagem diferente para cada emoção.
let emocao = prompt('Como você está se sentindo hoje? (feliz, triste, neutro)');
switch (emocao) {
    case 'feliz':
        console.log('Que ótimo que você está feliz!');
        break;
    case 'triste':
        console.log('Sinto muito que você esteja triste. Espero que seu dia melhore!');
        break;
    case 'neutro':
        console.log('Entendo, espero que seu dia seja bom!');
        break;
    default:
        console.log('Não reconheço essa emoção, mas espero que você esteja bem!');
        break;
}

// if ternário
2 > 1 ? console.log('e verdade') : console.log('e mentira');

let verif = 2 > 1 ? 'e verdade' : 'e mentira';
console.log(verif);
if (2 > 1) {
    console.log('e verdade');
} else {
    console.log('e mentira');
}