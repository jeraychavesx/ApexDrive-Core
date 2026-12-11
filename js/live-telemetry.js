// Lista de competidores adaptada a la estética oficial con alto contraste sobre pista roja
let competitors = [
  { id: 'CAR-01', name: 'CyberRacer_X', car: 'Zero-1 Cyber-Spec', color: '#00f3ff', progress: 0, speed: 45, lapTime: '1:10.82' },
  { id: 'CAR-02', name: 'KAIZEN-01', car: 'Zero-1 Gold Masters', color: '#fbbf24', progress: 0.25, speed: 44, lapTime: '1:11.20' },
  { id: 'CAR-03', name: 'VALKYRIE-09', car: 'Zero-1 Emerald FPV', color: '#10b981', progress: 0.50, speed: 42, lapTime: '1:11.90' },
  { id: 'CAR-04', name: 'ApexPro_01', car: 'Zero-1 White Ghost', color: '#ffffff', progress: 0.75, speed: 41, lapTime: '1:12.45' }
];

let isLive = true;

document.addEventListener('DOMContentLoaded', () => {
  initLiveControls();
  initTrackAndLeaderboard();
  
  // Actualización fluida
  setInterval(updateTelemetry, 100);
});

function initLiveControls() {
  const toggleBtn = document.getElementById('toggleStreamBtn');
  const videoBox = document.getElementById('videoContainer');
  const standbyBox = document.getElementById('standbyContainer');
  const pulseDot = document.getElementById('streamPulse');
  const statusText = document.getElementById('streamStatusText');

  toggleBtn.addEventListener('click', () => {
    isLive = !isLive;
    if (isLive) {
      videoBox.classList.remove('hidden');
      standbyBox.classList.add('hidden');
      pulseDot.classList.remove('offline');
      statusText.textContent = "TRANSMISIÓN EN VIVO";
    } else {
      videoBox.classList.add('hidden');
      standbyBox.classList.remove('hidden');
      pulseDot.classList.add('offline');
      statusText.textContent = "TRANSMISIÓN INACTIVA / STANDBY";
    }
  });
}

function initTrackAndLeaderboard() {
  const carsGroup = document.getElementById('carsGroup');
  carsGroup.innerHTML = '';

  competitors.forEach(comp => {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('id', `marker-${comp.id}`);
    circle.setAttribute('r', '7');
    circle.setAttribute('fill', comp.color);
    circle.setAttribute('stroke', 'rgba(12, 12, 15, 0.8)');
    circle.setAttribute('stroke-width', '2');
    carsGroup.appendChild(circle);
  });

  renderLeaderboard();
}

function updateTelemetry() {
  const path = document.getElementById('circuitPath');
  if (!path) return;
  
  const pathLength = path.getTotalLength();

  competitors.forEach(comp => {
    const speedVariation = (Math.random() - 0.48) * 0.003;
    comp.progress = (comp.progress + 0.005 + speedVariation) % 1;
    comp.speed = Math.floor(38 + Math.random() * 12);

    const point = path.getPointAtLength(comp.progress * pathLength);
    const marker = document.getElementById(`marker-${comp.id}`);
    if (marker) {
      marker.setAttribute('cx', point.x);
      marker.setAttribute('cy', point.y);
    }
  });

  competitors.sort((a, b) => b.progress - a.progress);
  renderLeaderboard();
}

function renderLeaderboard() {
  const tbody = document.getElementById('leaderboardBody');
  if (!tbody) return;
  
  tbody.innerHTML = '';

  competitors.forEach((comp, index) => {
    const pos = index + 1;
    const posClass = pos <= 3 ? `pos-${pos}` : '';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="pos-badge ${posClass}">#${pos}</td>
      <td style="font-weight: bold; color: ${comp.color};">${comp.name}</td>
      <td>${comp.car}</td>
      <td>${comp.lapTime}</td>
      <td>${comp.speed} km/h</td>
    `;
    tbody.appendChild(tr);
  });
}
