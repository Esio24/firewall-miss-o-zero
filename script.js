// --- 1. CONFIGURAÇÕES INICIAIS ---
let tempoRestante = 5 * 60; // 5 minutos convertidos em segundos
let cronometroInterval;

// Pegando os elementos do HTML que vamos manipular
const elCronometro = document.getElementById('cronometro'); // ESSA LINHA HAVIA SUMIDO!
const secaoE1 = document.getElementById('secao-enigma1');
const secaoE2 = document.getElementById('secao-enigma2');
const secaoE3 = document.getElementById('secao-enigma3');
const telaAzul = document.getElementById('tela-azul');
const telaVitoria = document.getElementById('telaVitoria');

// --- 2. LÓGICA DO TEMPO (CRONÔMETRO) ---
function iniciarJogo() {
    // Roda a função atualizarRelogio a cada 1000 milissegundos (1 segundo)
    cronometroInterval = setInterval(atualizarRelogio, 1000);
}

function atualizarRelogio() {
    tempoRestante--;
    
    // Calcula minutos e segundos
    let minutos = Math.floor(tempoRestante / 60);
    let segundos = tempoRestante % 60;
    
    // Coloca um '0' na frente se for menor que 10 (ex: 09:05)
    minutos = minutos < 10 ? '0' + minutos : minutos;
    segundos = segundos < 10 ? '0' + segundos : segundos;
    
    elCronometro.innerText = `${minutos}:${segundos}`;

    // Se o tempo acabar
    if (tempoRestante <= 0) {
        gameOver();
    }
}

// --- 3. TELAS FINAIS (VITÓRIA E DERROTA) ---
function gameOver() {
    clearInterval(cronometroInterval); // Para o relógio
    
    // Esconde a interface inteira do jogo (header e main)
    document.querySelector('header').classList.add('oculto');
    document.querySelector('main').classList.add('oculto');
    
    // Mostra a Tela Azul da Morte em tela cheia
    telaAzul.classList.remove('oculto');
    
    // Força o fundo da página inteira a ficar azul também
    document.body.style.backgroundColor = "#0000aa"; 
}

function mostrarVitoria() {
    clearInterval(cronometroInterval); // Para o relógio
    
    // Esconde a interface inteira do jogo (header e main)
    document.querySelector('header').classList.add('oculto');
    document.querySelector('main').classList.add('oculto');
    
    // Mostra a Tela de Vitória
    telaVitoria.classList.remove('oculto');

    // Pega o tempo restante da nossa variável
    let minutos = Math.floor(tempoRestante / 60);
    let segundos = tempoRestante % 60;

    // Formata e exibe na tela
    document.getElementById("tempoFinal").innerText =
        "TEMPO RESTANTE: " +
        String(minutos).padStart(2, '0') + ":" +
        String(segundos).padStart(2, '0');
}

function reiniciar() {
    location.reload(); // Atualiza a página inteira, zerando o jogo
}

// --- 4. LÓGICA DO ENIGMA 1 (BINÁRIO) ---
document.getElementById('btn-validar1').addEventListener('click', function() {
    const input = document.getElementById('input-senha1').value.trim();
    
    if (input === '1947') { // Resposta correta
        secaoE1.classList.add('oculto'); // Esconde E1
        secaoE2.classList.remove('oculto'); // Mostra E2
    } else {
        document.getElementById('msg-erro1').classList.remove('oculto');
    }
});

// --- 5. LÓGICA DO ENIGMA 2 (PORTAS) ---
let portasFechadas = 0;
const botoesPorta = document.querySelectorAll('.porta');
const btnAvancar2 = document.getElementById('btn-avancar2');

botoesPorta.forEach(botao => {
    botao.addEventListener('click', function() {
        const porta = this.getAttribute('data-numero');
        
        // Verifica se a porta clicada é a 21 (FTP) ou 23 (Telnet) e se já não foi clicada
        if ((porta === '21' || porta === '23') && !this.classList.contains('bloqueada')) {
            this.classList.add('bloqueada'); // Fica vermelha
            portasFechadas++;
            
            // Se as duas portas certas foram fechadas, libera o botão
            if (portasFechadas === 2) {
                btnAvancar2.disabled = false;
            }
        }
    });
});

btnAvancar2.addEventListener('click', function() {
    secaoE2.classList.add('oculto'); // Esconde E2
    secaoE3.classList.remove('oculto'); // Mostra E3 (O novo Enigma)
});

// --- 6. LÓGICA DO ENIGMA 3 (CIFRA DE CÉSAR) ---
document.getElementById('btn-validar3').addEventListener('click', function() {
    const input = document.getElementById('input-senha3').value.trim().toLowerCase();
    
    if (input === 'firewall') { 
        mostrarVitoria(); // CHAMANDO A SUA NOVA FUNÇÃO AQUI!
    } else {
        document.getElementById('msg-erro3').classList.remove('oculto');
    }
});

// --- Inicia o contador assim que o script é carregado ---
iniciarJogo();