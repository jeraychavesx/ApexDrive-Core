const WebSocket = require('ws');
const ws = new WebSocket('ws://localhost:3000/ws/telemetry');

ws.on('open', () => {
  console.log('✅ WS Client Conectado a ws://localhost:3000/ws/telemetry');
  setTimeout(() => {
    console.log('⚡ Enviando comando BOOST...');
    ws.send(JSON.stringify({ type: 'BOOST' }));
  }, 100);
});

let count = 0;
ws.on('message', (raw) => {
  const msg = JSON.parse(raw);
  if (msg.type === 'TELEMETRY_FRAME') {
    const t = msg.data.telemetry;
    console.log(`📊 Frame #${count + 1} | Velocidad: ${t.speedKmH} km/h | RPM: ${t.rpm} | Marcha: ${t.gear} | Sector: S${msg.data.timing.currentSector} | Boost: ${t.boostActive}`);
  } else {
    console.log('📩 Evento recibido:', msg);
  }
  count++;
  if (count >= 5) {
    console.log('🏁 Prueba de WebSocket completada con éxito.');
    ws.close();
    process.exit(0);
  }
});
