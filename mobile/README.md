# 🏎️ ApexDrive Mobile App Core

Aplicación móvil oficial de **ApexDrive Core** desarrollada en **React Native + Expo (TypeScript)**. 
Diseñada como estación de telemetría de bolsillo, pantalla secundaria de competición (Dash Display) y hub de torneos LAN.

---

## 📱 Módulos Integrados

1. **🕹️ Módulo 1: Cockpit & HUD Dinámico:**
   * Tacómetro de RPM (hasta 9,200 RPM) y shift-bar con LEDs reactivos (Verde → Amarillo → Rojo → Shift púrpura).
   * Velocímetro digital en tiempo real con indicador de aceleración PWM.
   * Posición en pista, vueltas y Delta en vivo (`-0.28s`).
   * Transmisión FPV multi-cámara (*CAM 1 On-Board*, *CAM 2 Chicane*, *CAM 3 Overview*).
   * Conmutador de banderas oficiales de comisaría (*Verde*, *Amarilla*, *Cuadros*).
   * Botón interactivo de simulación de aceleración Overdrive.

2. **⏱️ Módulo 3: Telemetry Ghost & Sectores F1:**
   * Comparador de vuelta récord vs. vuelta actual con delta general (`+0.235s`).
   * Sectores cronometrados (S1, S2, S3) con código de colores F1:
     * 🟣 **Púrpura:** Récord de sesión.
     * 🟢 **Verde:** Mejor personal (PB).
     * 🟡 **Amarillo:** Sin mejora.
   * Gráfica comparativa de velocidad de telemetría curva a curva.
   * Integración con **Apex AI Telemetry Coach**.

3. **🌐 Módulo 4: Hub LAN & Inscripciones a Torneos:**
   * Monitor de salas y mangas activas en el nodo LAN Bogotá.
   * **Inscripción interactiva a eventos y torneos futuros** con selección de escudería y chasis.
   * Generación de Ticket digital con código QR de acceso al paddock.

4. **🏆 Módulo 5: Pilot Passport & Leaderboard:**
   * Perfil del piloto con Gamertag, Escudería, ELO Rating y rango oficial.
   * Vitrina de trofeos digitales (🥇 Oro, 🥈 Plata, 🥉 Bronce).
   * Estadísticas de carrera (Winrate, victorias, podios).
   * Tabla de clasificación oficial LAN filtrable por ELO, mejores tiempos y victorias.

5. **🧠 Apex AI Telemetry Coach:**
   * Modal interactivo de análisis de ingeniería en lenguaje natural con recomendaciones de trazada, puntos de frenada y física de chasis PETG Zero-1.

---

## 💻 Guía para Visual Studio Code

### 1. Requisitos Previos
* [Node.js](https://nodejs.org/) (versión 18 o superior).
* [Visual Studio Code](https://code.visualstudio.com/).
* Aplicación **Expo Go** instalada en tu teléfono móvil (disponible gratis en [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent) y [Apple App Store](https://apps.apple.com/app/expo-go/id982107490)).

### 2. Extensiones Recomendadas para VS Code
* **Expo Tools** (`expo.vscode-expo-tools`)
* **React Native Tools** (`msjsdiag.vscode-react-native`)
* **Prettier - Code formatter** (`esbenp.prettier-vscode`)
* **ESLint** (`dbaeumer.vscode-eslint`)

### 3. Pasos de Ejecución Local
1. Abre la carpeta del proyecto en Visual Studio Code.
2. Abre una terminal integrada (`Ctrl + \`` o `Cmd + \``) y entra a la carpeta `mobile`:
   ```bash
   cd mobile
   ```
3. Instala las dependencias:
   ```bash
   npm install --legacy-peer-deps
   ```
4. Inicia el servidor de desarrollo de Expo:
   ```bash
   npx expo start
   ```
5. **Para ver la app en tu teléfono celular**:
   * Escanea el código QR que aparece en la terminal con la cámara de tu iPhone o desde la app **Expo Go** en Android.
6. **Para ver la app en el navegador web**:
   * Presiona la tecla `w` en la terminal o ejecuta:
   ```bash
   npm run web
   ```
