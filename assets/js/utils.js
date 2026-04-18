export function updateClock() {
  const agora = new Date();
  document.getElementById('clock').innerText = agora.toLocaleTimeString('pt-BR');
  if(document.getElementById('modalDiario').style.display === 'flex') {
    document.getElementById('dataPrancheta').innerText = agora.toLocaleString();
  }
}

export function abrirPrancheta() {
  document.getElementById('modalDiario').style.display = 'flex';
  document.getElementById('textoDiario').value = '';
  document.getElementById('textoDiario').focus();
}

export function fecharPrancheta() {
  document.getElementById('modalDiario').style.display = 'none';
}