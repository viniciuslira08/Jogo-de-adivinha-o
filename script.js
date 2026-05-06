// Número aleatório entre 1 e 100
let numeroSecreto = Math.floor(Math.random() * 100) + 1;

// Tentativas
let maxTentativas = 10;
let tentativasRestantes = maxTentativas;

// Elementos
const mensagem = document.getElementById("mensagem");
const tentativas = document.getElementById("tentativas");

// Inicializa texto
tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

function chutar() {
    const input = document.getElementById("palpite");
    let palpite = parseInt(input.value);

    // Validação
    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        mensagem.textContent = "Digite um número válido entre 1 e 100!";
        return;
    }

    // Diminui tentativas
    tentativasRestantes--;

    // Lógica do jogo
    if (palpite === numeroSecreto) {
        mensagem.textContent = "🎉 Você acertou!";
        finalizarJogo();
    } else if (palpite < numeroSecreto) {
        mensagem.textContent = "⬆️ O número secreto é maior!";
    } else {
        mensagem.textContent = "⬇️ O número secreto é menor!";
    }

    // Atualiza tentativas
    tentativas.textContent = `Tentativas restantes: ${tentativasRestantes}`;

    // Verifica derrota
    if (tentativasRestantes === 0 && palpite !== numeroSecreto) {
        mensagem.textContent = `❌ Você perdeu! O número era ${numeroSecreto}`;
        finalizarJogo();
    }

    // Limpa input
    input.value = "";
}

// Finaliza o jogo
function finalizarJogo() {
    document.getElementById("palpite").disabled = true;
}