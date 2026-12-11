/**
 * ApexDrive Core - Real-Time Telemetry Hub & WebSocket Engine
 * Despacha flujos de telemetría a baja latencia (<15ms) a los clientes móviles
 * y procesa comandos de control en tiempo real.
 */

const WebSocket = require('ws');
const simulator = require('./simulator');

class TelemetryEngine {
  constructor() {
    this.wss = null;
    this.clients = new Set();
    this.broadcastInterval = null;
    this.tickRateHz = 20; // 20 frames por segundo (50ms interval)
  }

  initialize(server) {
    this.wss = new WebSocket.Server({ server, path: '/ws/telemetry' });

    this.wss.on('connection', (ws, req) => {
      this.clients.add(ws);
      console.log(`📡 [WS Telemetry] Nuevo cliente móvil conectado. Total: ${this.clients.size}`);

      // Enviar frame inicial inmediatamente
      ws.send(JSON.stringify({
        type: 'TELEMETRY_FRAME',
        data: simulator.getTelemetryFrame()
      }));

      ws.on('message', (message) => {
        try {
          const parsed = JSON.parse(message);
          this.handleClientMessage(ws, parsed);
        } catch (e) {
          console.error('⚠️ Mensaje WS no válido:', message.toString());
        }
      });

      ws.on('close', () => {
        this.clients.delete(ws);
        console.log(`🔌 [WS Telemetry] Cliente desconectado. Restantes: ${this.clients.size}`);
      });

      ws.on('error', (err) => {
        console.error('❌ Error en socket WS:', err.message);
        this.clients.delete(ws);
      });
    });

    // Iniciar loop de broadcast de telemetría
    this.startBroadcastLoop();
  }

  handleClientMessage(ws, msg) {
    switch (msg.type) {
      case 'PING':
        ws.send(JSON.stringify({ type: 'PONG', clientTime: msg.clientTime, serverTime: Date.now() }));
        break;

      case 'BOOST':
        console.log('⚡ [Telemetry] Nitro / Boost activado por el piloto');
        simulator.triggerBoost();
        this.broadcast({
          type: 'EVENT_BOOST_ACTIVATED',
          pilot: 'KAIZEN-01',
          durationMs: 3000
        });
        break;

      case 'INJECT_RAW_TELEMETRY':
        // Punto de entrada para hardware físico ESP32 / STM32
        if (msg.payload) {
          // Si llega telemetría física, sobreescribir simulador
          this.broadcast({
            type: 'TELEMETRY_FRAME',
            data: msg.payload
          });
        }
        break;

      default:
        console.log('ℹ️ Comando WS recibido:', msg.type);
    }
  }

  startBroadcastLoop() {
    if (this.broadcastInterval) clearInterval(this.broadcastInterval);

    const intervalMs = Math.round(1000 / this.tickRateHz);
    this.broadcastInterval = setInterval(() => {
      if (this.clients.size === 0) return;

      const frame = simulator.update(intervalMs / 1000);
      const packet = JSON.stringify({
        type: 'TELEMETRY_FRAME',
        data: frame
      });

      for (const client of this.clients) {
        if (client.readyState === WebSocket.OPEN) {
          client.send(packet);
        }
      }
    }, intervalMs);
  }

  broadcast(messageObj) {
    const payload = JSON.stringify(messageObj);
    for (const client of this.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload);
      }
    }
  }
}

module.exports = new TelemetryEngine();
