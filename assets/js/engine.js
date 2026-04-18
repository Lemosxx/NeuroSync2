import { CONFIG } from './config.js';
import { state } from './state.js';
import { updateUI } from './ui.js';

export function calcularRisco() {
  // 1. Pegamos os valores atuais dos sliders
  const bpm = +document.getElementById('bpm').value;
  const hrv = +document.getElementById('hrv').value;
  const tela = +document.getElementById('tela').value;
  const troca = document.getElementById('troca').checked;

  // 2. ATUALIZAR OS NÚMEROS NA TELA (O fix está aqui! ✨)
  document.getElementById('bpmVal').innerText = bpm;
  document.getElementById('hrvVal').innerText = hrv;
  // O .toFixed(1) garante que fique com uma casa decimal, ex: "1.5h"
  document.getElementById('telaVal').innerText = tela.toFixed(1) + 'h'; 

  // 3. Continua com a matemática do Risco
  let bruto = 0;
  
  if (bpm > 100) bruto += CONFIG.pesos.bpm;
  if (hrv < 40) bruto += CONFIG.pesos.hrv;
  if (tela > 3) bruto += CONFIG.pesos.tela;
  if (troca) bruto += CONFIG.pesos.troca;

  // Matemática para fazer o número subir e descer suavemente
  state.scoreSuavizado += (bruto - state.scoreSuavizado) * 0.15;
  updateUI(state.scoreSuavizado);
}