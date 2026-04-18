import { state } from './state.js';

let loopBreathe;

export function startIntervention() {
  document.getElementById('modalBreathe').style.display = 'flex';
  runBreatheCycle();
  loopBreathe = setInterval(runBreatheCycle, 19000);
}

function runBreatheCycle() {
  const txt = document.getElementById('breatheTxt');
  const circle = document.getElementById('breatheCircle');
  
  txt.innerText = "Inspire...";
  circle.style.transform = "scale(2.2)";
  
  setTimeout(() => {
    txt.innerText = "Segure...";
    setTimeout(() => {
      txt.innerText = "Expire...";
      circle.style.transform = "scale(1)";
    }, 7000);
  }, 4000);
}

export function closeIntervention() {
  clearInterval(loopBreathe);
  document.getElementById('modalBreathe').style.display = 'none';
  state.criseAtiva = false;
  // Dá um reset nos sliders para não entrar em crise de novo imediatamente
  document.getElementById('bpm').value = 80;
  document.getElementById('hrv').value = 60;
}