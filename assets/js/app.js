import { calcularRisco } from './engine.js';
import { initEvents } from './events.js';
import { loadLogs } from './storage.js';
import { updateClock } from './utils.js';

function init() {
  initEvents();
  loadLogs();
  updateClock();

  // Mantém o relógio e o cálculo de risco rodando em tempo real
  setInterval(updateClock, 1000);
  setInterval(calcularRisco, 100); 
}

window.onload = init;