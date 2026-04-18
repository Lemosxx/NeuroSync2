import { CONFIG } from './config.js';
import { state } from './state.js';
import { startIntervention } from './intervention.js';

export function updateUI(score) {
  const rounded = Math.round(score);
  const display = document.getElementById('scoreDisplay');
  const statusTxt = document.getElementById('statusTxt');
  const descTxt = document.getElementById('descTxt');
  const circle = document.getElementById('circle');
  const dot = document.getElementById('headerDot');
  const aiTrend = document.getElementById('aiTrend');

  display.innerText = rounded;

  let cor = "var(--green)";
  let status = "Estável";
  let desc = "Sinais dentro do padrão";
  let trend = "NOMINAL";

  if (rounded >= 2) { cor = "var(--yellow)"; status = "Atenção"; desc = "Leve desvio detectado"; trend = "ALERTA"; }
  if (rounded >= 4) { cor = "var(--red)"; status = "Risco"; desc = "Sobrecarga elevada"; trend = "CRÍTICO"; }
  if (rounded >= 5) { cor = "var(--darkred)"; status = "Crise"; desc = "Intervenção necessária"; trend = "PERIGO"; }

  // Atualiza as cores na tela
  statusTxt.innerText = status; statusTxt.style.color = cor;
  descTxt.innerText = desc;
  dot.style.background = cor;
  aiTrend.innerText = trend; aiTrend.style.borderColor = cor; aiTrend.style.color = cor;
  circle.style.background = `conic-gradient(${cor} ${(score / 5) * 100}%, rgba(255,255,255,0.05) 0%)`;

  // Se o score bater o limite da crise, ativa a intervenção
  if (rounded >= CONFIG.thresholdCrise && !state.criseAtiva) {
    state.criseAtiva = true;
    setTimeout(startIntervention, 1500);
  }
}