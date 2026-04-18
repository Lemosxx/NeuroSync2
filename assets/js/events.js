import { calcularRisco } from './engine.js';
import { abrirPrancheta, fecharPrancheta } from './utils.js';
import { salvarDiario, exportData, loadLogs } from './storage.js';
import { acionarSirene, cancelarSirene } from './sos.js';
import { closeIntervention } from './intervention.js';

export function initEvents() {
  // Escuta os sliders e checkbox
  document.querySelectorAll('input').forEach(i => i.addEventListener('input', calcularRisco));

  // Botões principais
  document.getElementById('btnAnotar').addEventListener('click', abrirPrancheta);
  document.getElementById('btnExportar').addEventListener('click', exportData);
  document.getElementById('sosBtn').addEventListener('click', acionarSirene);

  // Modais
  document.getElementById('btnCancelarDiario').addEventListener('click', fecharPrancheta);
  document.getElementById('btnSalvarDiario').addEventListener('click', salvarDiario);
  
  document.getElementById('btnFecharAlertaSucesso').addEventListener('click', () => {
    document.getElementById('modalSosSuccess').style.display = 'none';
  });

  document.getElementById('btnAbortarSiren').addEventListener('click', cancelarSirene);
  document.getElementById('btnEncerrarBreathe').addEventListener('click', closeIntervention);
}