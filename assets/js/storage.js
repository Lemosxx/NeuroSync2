import { CONFIG } from './config.js';
import { state } from './state.js';
import { fecharPrancheta } from './utils.js';

export function salvarDiario() {
  const campo = document.getElementById('textoDiario');
  const texto = campo.value.trim();
  
  if (!texto) {
    alert("Por favor, descreva o que está sentindo.");
    return;
  }

  const logs = JSON.parse(localStorage.getItem('ns_logs') || '[]');
  const novoLog = {
    id: Date.now(),
    data: new Date().toLocaleString(),
    texto: texto,
    biometria: {
      bpm: document.getElementById('bpm').value,
      hrv: document.getElementById('hrv').value,
      score: Math.round(state.scoreSuavizado)
    }
  };

  logs.unshift(novoLog);
  if (logs.length > CONFIG.maxLogs) logs.pop();
  
  localStorage.setItem('ns_logs', JSON.stringify(logs));
  fecharPrancheta();
  loadLogs();
}

export function loadLogs() {
  const container = document.getElementById('logsContainer');
  const logs = JSON.parse(localStorage.getItem('ns_logs') || '[]');
  
  container.innerHTML = logs.length ? '' : '<p style="font-size:11px; color:#555; text-align:center">Nenhum registro.</p>';
  
  logs.forEach(log => {
    container.innerHTML += `
      <div class="log-item">
        <div class="log-date">${log.data} | Score: ${log.biometria.score}</div>
        <div>${log.texto}</div>
      </div>
    `;
  });
}

export function exportData() {
  const btn = document.getElementById('btnExportar');
  const logs = localStorage.getItem('ns_logs') || '[]';
  const originalTxt = btn.innerHTML;
  
  btn.innerHTML = "⏳ Gerando...";
  
  setTimeout(() => {
    const data = {
      app: "NeuroSync Pro",
      export_date: new Date().toISOString(),
      user_history: JSON.parse(logs)
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `NeuroSync_Clinical_Report_${Date.now()}.json`;
    a.click();
    
    btn.innerHTML = "✅ Pronto";
    setTimeout(() => btn.innerHTML = originalTxt, 2000);
  }, 1000);
}