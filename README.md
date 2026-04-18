# NeuroSync Pro | Clinical Intelligence

## 🧠 Sobre o Projeto
O **NeuroSync Pro** é um painel de inteligência clínica projetado para simular o monitoramento de métricas biométricas e comportamentais, calculando em tempo real o risco de sobrecarga cognitiva ou estresse. O sistema processa dados fisiológicos e aciona protocolos de intervenção automatizados.

## ⚙️ Funcionalidades
* **Monitoramento Biomédico:** Controle simulado de BPM, HRV (Variabilidade da Frequência Cardíaca), Tempo de Tela e Troca Rápida de Tarefas.
* **Motor de Risco (Engine):** Cálculo de *score* suavizado (interpolação linear) baseado em pesos específicos para cada variável.
* **Níveis de Alerta:** Classificação dinâmica da interface nos estados: Estável, Atenção, Risco e Crise.
* **Intervenção Automática:** Acionamento de um protocolo guiado de respiração (técnica 4-7-8) caso o limiar de crise seja atingido.
* **Protocolo SOS:** Sirene visual e contagem regressiva para simulação de notificação da rede de apoio.
* **Diário Clínico:** Sistema de registro em formato de prancheta que salva os relatos e o estado biométrico atual no `localStorage` do navegador.
* **Exportação de Dados:** Geração e download de relatórios do histórico do paciente em formato `.json`.

## 🛠️ Tecnologias e Arquitetura
* **Frontend:** HTML5 e CSS3 (variáveis customizadas, Flexbox, CSS Grid e keyframes).
* **Lógica:** JavaScript Puro (Vanilla JS - ES6+).
* **Arquitetura:** Estruturação orientada a **ES Modules** (`import`/`export`), promovendo separação de responsabilidades (Clean Code) e modularidade.

## 📂 Estrutura de Diretórios
```text
neurosync-pro/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        ├── app.js           # Ponto de entrada (Inicializador)
        ├── config.js        # Parâmetros e pesos do sistema
        ├── engine.js        # Motor matemático de cálculo de risco
        ├── events.js        # Listeners e roteamento de ações
        ├── intervention.js  # Lógica do exercício de respiração
        ├── sos.js           # Controle da sirene de emergência
        ├── state.js         # Gerenciamento de estado global
        ├── storage.js       # CRUD no Local Storage e gerador de relatórios
        ├── ui.js            # Renderização dinâmica do painel
        └── utils.js         # Funções auxiliares (relógio, toggle de modais)