const confirmacao = document.getElementById('confirmacao').onclick = function () {
let escolhaComputador  = ''
let random = Math.floor(Math.random() * 3) + 1;

if (random === 1) {
    escolhaComputador = 'Tesoura';
} else if (random === 2) {
    escolhaComputador = 'Pedra';
} else if (random === 3) {
    escolhaComputador = 'Papel';
} else {
    console.log("Ocorreu um erro.");
}
    let escolha = document.getElementById('escolha').value;

if (escolha === 'Pedra' && escolhaComputador === 'Tesoura') {
    alert('Boa, você ganhou! O adversário escolheu:' + escolhaComputador);
} else if (escolha === 'Pedra' && escolhaComputador === 'Papel') {
    alert('você perdeu! O adversário escolheu:' + escolhaComputador);

} else if (escolha === 'Pedra' && escolhaComputador === 'Pedra') {
    alert('Empate. O adversário escolheu:' + escolhaComputador);

} else if (escolha === 'Papel' && escolhaComputador === 'Pedra') {
    alert('Boa, você ganhou! O adversário escolheu:' + escolhaComputador);

} else if (escolha === 'Papel' && escolhaComputador === 'Tesoura') {
    alert('você perdeu! O adversário escolheu:' + escolhaComputador);

} else if (escolha === 'Papel' && escolhaComputador === 'Papel') {
    alert('Empate. O adversário escolheu:' + escolhaComputador);

} else if (escolha === 'Tesoura' && escolhaComputador === 'Papel') {
    alert('Boa, você ganhou! O adversário escolheu:' + escolhaComputador);

} else if (escolha === 'Tesoura' && escolhaComputador === 'Pedra') {
    alert('você perdeu! O adversário escolheu:' + escolhaComputador);

} else if (escolha == 'Tesoura' && escolhaComputador == 'Tesoura') {
    alert('Empate. O adversário escolheu:' + escolhaComputador);
}
};