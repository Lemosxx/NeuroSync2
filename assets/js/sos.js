import { state } from './state.js';

export function acionarSirene() {
  if (state.sosAtivo) return;
  state.sosAtivo = true;
  
  const layer = document.getElementById('sirenLayer');
  const timerDisplay = document.getElementById('sosTimer');
  const btnSos = document.getElementById('sosBtn');
  
  let tempo = 4;
  layer.style.display = 'flex';
  timerDisplay.innerText = tempo;
  btnSos.disabled = true;

  state.sosInterval = setInterval(() => {
    tempo--;
    timerDisplay.innerText = tempo;
    if (tempo <= 0) {
      finalizarSirene(true);
    }
  }, 1000);
}

export function cancelarSirene() {
  finalizarSirene(false);
}

function finalizarSirene(sucesso) {
  clearInterval(state.sosInterval);
  state.sosInterval = null;
  state.sosAtivo = false;
  document.getElementById('sirenLayer').style.display = 'none';
  document.getElementById('sosBtn').disabled = false;

  if (sucesso) {
    document.getElementById('modalSosSuccess').style.display = 'flex';
  }
}