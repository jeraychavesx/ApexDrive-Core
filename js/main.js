document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('interruptor');
    const icono = boton?.querySelector('i');
    
    // Alias para la raíz <html> (<:root> en CSS)
    const raiz = document.documentElement;

    if (!boton || !icono) return;

    // 1. Función única para sincronizar la UI con la raíz
    const sincronizarTema = (esClaro) => {
        raiz.classList.toggle('tema-claro', esClaro);
        icono.className = esClaro ? 'fas fa-sun' : 'fas fa-moon';
    };

    // 2. Determinar estado inicial (localStorage > Preferencia del S.O.)
    const temaGuardado = localStorage.getItem('tema');
    const prefiereClaro = window.matchMedia('(prefers-color-scheme: light)').matches;
    const esClaroInicial = temaGuardado ? temaGuardado === 'claro' : prefiereClaro;

    // Aplicar estado e ícono
    sincronizarTema(esClaroInicial);

    // 3. Evento de alternancia
    boton.addEventListener('click', () => {
        const esClaroNuevo = !raiz.classList.contains('tema-claro');
        
        sincronizarTema(esClaroNuevo);
        localStorage.setItem('tema', esClaroNuevo ? 'claro' : 'oscuro');
    });
});

// ==========================================================================
// FORMULARIO DE CONTACTO (Handling sin inline JS)
// ==========================================================================
const formularioContacto = document.querySelector('.contact-form');

if (formularioContacto) {
    formularioContacto.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita el recargado de la página
        
        // Extraemos los datos del formulario de forma limpia con FormData
        const datos = new FormData(formularioContacto);
        const piloto = datos.get('nombre');
        const organizacion = datos.get('empresa');

        // Simulamos envío exitoso
        alert(`[SISTEMA APEXDRIVE]: Datos de ${piloto} (${organizacion}) registrados correctamente en el Dossier de Ingeniería.`);
        
        formularioContacto.reset();
    });
}

// ==========================================================================
// SIMULADOR DE TELEMETRÍA FPV (HUD INTERACTIVO EN HERO)
// ==========================================================================
const videoMockup = document.querySelector('.hero-video-mockup');

if (videoMockup) {
    // Insertamos la estructura visual del HUD de diagnóstico dentro del recuadro
    videoMockup.innerHTML = `
        <div class="hud-overlay-container">
            <div class="hud-status"><span class="pulse-dot"></span> EN VIVO - CANAL FPV #01</div>
            <div class="hud-metrics">
                <div>LATENCIA: <span id="hud-ping">12</span> ms</div>
                <div>BATERÍA: <span id="hud-battery">98</span>%</div>
                <div>VELOCIDAD: <span id="hud-speed">0</span> KM/H</div>
            </div>
        </div>
    `;

    // Función para simular variaciones de telemetría en tiempo real
    setInterval(() => {
        const pingEl = document.getElementById('hud-ping');
        const batteryEl = document.getElementById('hud-battery');
        const speedEl = document.getElementById('hud-speed');

        if (pingEl && batteryEl && speedEl) {
            // Genera fluctuaciones realistas de latencia (entre 8ms y 16ms)
            pingEl.textContent = Math.floor(Math.random() * (16 - 8 + 1)) + 8;
            
            // Simula velocidad variable
            speedEl.textContent = Math.floor(Math.random() * (120 - 85 + 1)) + 85;
        }
    }, 1500);
}

// ==========================================================================
// CONTROLADOR DE TEMA VISUAL (DARK / LIGHT MODE)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const botonTema = document.getElementById('interruptor');
    
    if (!botonTema) return; // Guarda de seguridad por si el elemento no existe

    const icono = botonTema.querySelector('i');

    // 1. Verificar si el usuario ya tenía el tema claro guardado en localStorage
    const temaGuardado = localStorage.getItem('apexdrive_theme');

    if (temaGuardado === 'claro') {
        document.body.classList.add('tema-claro');
        if (icono) {
            icono.className = 'fas fa-sun'; // Muestra el Sol si está activo el Tema Claro
        }
    }

    // 2. Escuchar el evento Click en el botón
    botonTema.addEventListener('click', () => {
        document.body.classList.toggle('tema-claro');
        const esClaro = document.body.classList.contains('tema-claro');

        // Alternar ícono entre Luna y Sol
        if (icono) {
            icono.className = esClaro ? 'fas fa-sun' : 'fas fa-moon';
        }

        // Guardar la preferencia en la sesión del usuario
        localStorage.setItem('apexdrive_theme', esClaro ? 'claro' : 'oscuro');
    });
});

// ==========================================================================
// PÁGINA COMPETENCIAS: LÓGICA DE INTERACTIVIDAD
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {

    // 1. COUNTDOWN TIMER EN VIVO (Simulación Reloj Cyberpunk)
    const cdSeconds = document.getElementById('cd-seconds');
    const cdMinutes = document.getElementById('cd-minutes');

    if (cdSeconds && cdMinutes) {
        setInterval(() => {
            let sec = parseInt(cdSeconds.textContent);
            if (sec > 0) {
                cdSeconds.textContent = (sec - 1).toString().padStart(2, '0');
            } else {
                cdSeconds.textContent = "59";
                let min = parseInt(cdMinutes.textContent);
                if (min > 0) {
                    cdMinutes.textContent = (min - 1).toString().padStart(2, '0');
                }
            }
        }, 1000);
    }

    // 2. MODAL EMERGENTE DE INSCRIPCIÓN HUD
    const modal = document.getElementById('modal-inscripcion');
    const btnCerrar = document.getElementById('btn-cerrar-modal');
    const btnsInscribirse = document.querySelectorAll('.btn-inscribirse');
    const modalTorneoNombre = document.getElementById('modal-torneo-nombre');
    const formRegistro = document.getElementById('form-registro-piloto');

    if (modal) {
        // Abrir Modal al presionar botón de inscripción
        btnsInscribirse.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const nombreTorneo = e.target.getAttribute('data-torneo') || 'Torneo Oficial ApexDrive';
                if (modalTorneoNombre) modalTorneoNombre.textContent = nombreTorneo;
                modal.classList.add('active');
            });
        });

        // Cerrar Modal
        if (btnCerrar) {
            btnCerrar.addEventListener('click', () => modal.classList.remove('active'));
        }

        // Cerrar al hacer clic fuera de la tarjeta
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });

        // Simulación de envío de formulario
        if (formRegistro) {
            formRegistro.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('¡Registro Exitoso! Te enviamos los detalles del lobby a tu correo.');
                modal.classList.remove('active');
                formRegistro.reset();
            });
        }
    }

    // 3. SELECTOR DE CÁMARA VOD CON CAMBIO DE TELEMETRÍA
    const btnCamFpv = document.getElementById('btn-cam-fpv');
    const btnCamCircuit = document.getElementById('btn-cam-circuit');
    const vodCamLabel = document.getElementById('vod-cam-label');
    const vodSpeed = document.getElementById('vod-speed');

    if (btnCamFpv && btnCamCircuit) {
        btnCamFpv.addEventListener('click', () => {
            btnCamFpv.classList.add('active');
            btnCamCircuit.classList.remove('active');
            if (vodCamLabel) vodCamLabel.textContent = 'CAM 1 - FPV PILOTO';
            if (vodSpeed) vodSpeed.textContent = '42.8 KM/H';
        });

        btnCamCircuit.addEventListener('click', () => {
            btnCamCircuit.classList.add('active');
            btnCamFpv.classList.remove('active');
            if (vodCamLabel) vodCamLabel.textContent = 'CAM 2 - PANORÁMICA PISTA';
            if (vodSpeed) vodSpeed.textContent = 'PANORÁMICA GLOBAL';
        });
    }
});

// ==========================================================================
// CONTROLADOR DEL LEADERBOARD INTERACTIVO (COMPETENCIAS.HTML)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {

    // 1. BASE DE DATOS MOCK DE PILOTOS / RANKINGS
    const leaderboardData = {
        elo: [
            { pos: "01", badge: "gold", nick: "CyberRacer_X", team: "Redline Dynamics", record: "34.215s", wins: 12, elo: "1,250 PTS" },
            { pos: "02", badge: "silver", nick: "ApexKitten", team: "Ghost Racing", record: "34.890s", wins: 9, elo: "1,180 PTS" },
            { pos: "03", badge: "bronze", nick: "Vortex_JP", team: "Neón Drivers", record: "35.012s", wins: 7, elo: "1,090 PTS" },
            { pos: "04", badge: "", nick: "DriftKing99", team: "Apex Factory", record: "35.400s", wins: 5, elo: "980 PTS" },
            { pos: "05", badge: "", nick: "TelemetryPro", team: "Independent", record: "35.810s", wins: 3, elo: "920 PTS" }
        ],
        tiempos: [
            { pos: "01", badge: "gold", nick: "CyberRacer_X", team: "Redline Dynamics", record: "33.980s", wins: 12, elo: "1,250 PTS" },
            { pos: "02", badge: "silver", nick: "Vortex_JP", team: "Neón Drivers", record: "34.110s", wins: 7, elo: "1,090 PTS" },
            { pos: "03", badge: "bronze", nick: "ApexKitten", team: "Ghost Racing", record: "34.890s", wins: 9, elo: "1,180 PTS" },
            { pos: "04", badge: "", nick: "TelemetryPro", team: "Independent", record: "35.105s", wins: 3, elo: "920 PTS" },
            { pos: "05", badge: "", nick: "DriftKing99", team: "Apex Factory", record: "35.400s", wins: 5, elo: "980 PTS" }
        ],
        victorias: [
            { pos: "01", badge: "gold", nick: "CyberRacer_X", team: "Redline Dynamics", record: "34.215s", wins: 15, elo: "1,250 PTS" },
            { pos: "02", badge: "silver", nick: "ApexKitten", team: "Ghost Racing", record: "34.890s", wins: 11, elo: "1,180 PTS" },
            { pos: "03", badge: "bronze", nick: "DriftKing99", team: "Apex Factory", record: "35.400s", wins: 8, elo: "980 PTS" },
            { pos: "04", badge: "", nick: "Vortex_JP", team: "Neón Drivers", record: "35.012s", wins: 7, elo: "1,090 PTS" },
            { pos: "05", badge: "", nick: "TelemetryPro", team: "Independent", record: "35.810s", wins: 4, elo: "920 PTS" }
        ]
    };

    // 2. REFERENCIAS AL DOM
    const filterBtns = document.querySelectorAll('.filter-btn');
    const tableBody = document.getElementById('tabla-leaderboard-body');

    // 3. FUNCIÓN PARA DIBUJAR LAS FILAS DE LA TABLA
    function renderLeaderboard(filterCategory) {
        if (!tableBody || !leaderboardData[filterCategory]) return;

        const data = leaderboardData[filterCategory];
        
        // Generar HTML dinámico
        tableBody.innerHTML = data.map(row => {
            const badgeClass = row.badge ? `podium-badge ${row.badge}` : '';
            return `
                <tr>
                    <td><span class="${badgeClass}">${row.pos}</span></td>
                    <td><strong>${row.nick}</strong></td>
                    <td>${row.team}</td>
                    <td class="time-highlight">${row.record}</td>
                    <td>${row.wins}</td>
                    <td><strong>${row.elo}</strong></td>
                </tr>
            `;
        }).join('');
    }

    // 4. LISTENERS DE CLIC EN PESTAÑAS DE FILTRO
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Quitar clase active de todos los botones
                filterBtns.forEach(b => b.classList.remove('active'));
                
                // Activar el botón clickeado
                e.target.classList.add('active');

                // Obtener el tipo de filtro (elo, tiempos, victorias)
                const category = e.target.getAttribute('data-filter');
                
                // Re-renderizar la tabla
                renderLeaderboard(category);
            });
        });
    }
});

// ==========================================================================
// CONTROLADOR DEL MODAL DE INSCRIPCIÓN (CTA)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {

    const modal = document.getElementById('modal-inscripcion');
    const openModalBtns = document.querySelectorAll('.btn-nav-cta, .btn-inscripcion-card');
    const closeModalBtn = document.getElementById('btn-cerrar-modal');
    const cancelModalBtn = document.getElementById('btn-cancelar-modal');
    const formRegistro = document.getElementById('form-registro-torneo');
    const feedbackBox = document.getElementById('modal-feedback');

    // Función para abrir el modal
    function openModal() {
        if (modal) modal.classList.add('active');
    }

    // Función para cerrar el modal
    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            if (formRegistro) formRegistro.reset();
            if (feedbackBox) feedbackBox.classList.add('hidden');
        }
    }

    // Event Listeners para abrir modal en botones CTA
    if (openModalBtns.length > 0) {
        openModalBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openModal();
            });
        });
    }

    // Event Listeners para cerrar modal
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    if (cancelModalBtn) cancelModalBtn.addEventListener('click', closeModal);

    // Cerrar si se hace clic fuera del contenido del modal
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    // Manejo de Envío del Formulario
    if (formRegistro) {
        formRegistro.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nick = document.getElementById('pilot-nick').value;
            const torneoSelect = document.getElementById('torneo-select');
            const torneoNombre = torneoSelect.options[torneoSelect.selectedIndex].text;

            // Simulación de procesamiento de datos
            feedbackBox.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <p><strong>¡Piloto ${nick} registrado con éxito!</strong><br>Inscripción confirmada para: <em>${torneoNombre}</em>.</p>
            `;
            feedbackBox.classList.remove('hidden');

            // Cerrar automáticamente después de 2.5 segundos
            setTimeout(() => {
                closeModal();
            }, 2500);
        });
    }
});

// Animación de trazado SVG progresivo al entrar en pantalla
const observerOptions = { threshold: 0.5 };

const trackObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const path = entry.target.querySelector('.track-line');
      if (path) {
        path.classList.add('animate-track'); // Activa la animación CSS de dibujo
      }
    }
  });
}, observerOptions);

document.querySelectorAll('.circuit-card').forEach(card => trackObserver.observe(card));


// Efecto de inclinación 3D al pasar el cursor
document.querySelectorAll('.circuit-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    card.style.transform = `perspective(1000px) rotateX(${-y / 20}deg) rotateY(${x / 20}deg) translateY(-5px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
  });
});

// ==========================================================================
// LÓGICA DE ARRASTRE REAL (POINTER EVENTS) PARA PALANCA DE CAMBIOS
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  const knob = document.getElementById('gatedKnob');
  const plate = document.getElementById('gatedPlate');
  const gearDisplay = document.getElementById('gatedGearDisplay');
  const slotD = document.querySelector('.slot-d');
  const instruction = document.getElementById('gatedInstruction');
  const contactForm = document.getElementById('telemetryForm');

  if (!knob || !plate || !contactForm) return;

  let isDragging = false;
  let startY = 0;
  let currentY = 0;
  let maxDrag = 0;
  let isEngaged = false;

  function calculateMaxDrag() {
    maxDrag = plate.clientHeight - knob.clientHeight - 30;
  }

  calculateMaxDrag();
  window.addEventListener('resize', calculateMaxDrag);

  // Iniciar Arrastre
  knob.addEventListener('pointerdown', (e) => {
    if (isEngaged) return;

    // Validar si los campos requeridos de la izquierda están completos
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    isDragging = true;
    startY = e.clientY - currentY;
    knob.setPointerCapture(e.pointerId);
    knob.style.transition = 'none';
  });

  // Movimiento Vertical
  knob.addEventListener('pointermove', (e) => {
    if (!isDragging || isEngaged) return;

    let deltaY = e.clientY - startY;

    if (deltaY < 0) deltaY = 0;
    if (deltaY > maxDrag) deltaY = maxDrag;

    currentY = deltaY;
    knob.style.transform = `translateY(${currentY}px)`;

    // Iluminar indicador 'D' al acercarse al final del canal
    if (currentY / maxDrag > 0.75) {
      slotD.classList.add('active');
    } else {
      slotD.classList.remove('active');
    }
  });

  // Soltar la palanca
  const endDrag = () => {
    if (!isDragging || isEngaged) return;
    isDragging = false;

    // Si se desplaza más del 85% hacia abajo, engrana en [D]
    if (currentY >= maxDrag * 0.85) {
      currentY = maxDrag;
      knob.style.transition = 'transform 0.2s ease-out';
      knob.style.transform = `translateY(${currentY}px)`;
      engageGear();
    } else {
      // Retorno con efecto resorte hacia [N]
      currentY = 0;
      knob.style.transition = 'transform 0.4s cubic-bezier(0.68, -0.55, 0.26, 1.55)';
      knob.style.transform = `translateY(0px)`;
      slotD.classList.remove('active');
    }
  };

  knob.addEventListener('pointerup', endDrag);
  knob.addEventListener('pointercancel', endDrag);

  function engageGear() {
    isEngaged = true;
    gearDisplay.textContent = 'GEAR: D';
    gearDisplay.style.color = '#10b981';
    instruction.innerHTML = '¡ENLACE ESTABLECIDO!<br>ENVIANDO TELEMETRÍA...';
    instruction.style.color = '#10b981';

    // Retroalimentación háptica en dispositivos móviles
    if (navigator.vibrate) {
      navigator.vibrate([40, 80, 40]);
    }

    // Simulación de envío de datos
    setTimeout(() => {
      alert('¡Telemetría recibida con éxito! Nos pondremos en contacto contigo.');
      resetGatedShifter();
      contactForm.reset();
    }, 1200);
  }

  function resetGatedShifter() {
    isEngaged = false;
    currentY = 0;
    knob.style.transition = 'transform 0.5s ease';
    knob.style.transform = `translateY(0px)`;
    gearDisplay.textContent = 'GEAR: N';
    gearDisplay.style.color = '';
    slotD.classList.remove('active');
    instruction.innerHTML = 'ARRASTRA ABAJO [D]<br>PARA ENVIAR';
    instruction.style.color = '';
  }
});




// ==========================================================================
// CONTROLADOR DEL LOADER HOLOGRÁFICO (FAST-LAUNCH 1.4s) - APEXDRIVE CORE
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("pageLoader");
  const rpmValue = document.getElementById("rpmValue");
  const leds = document.querySelectorAll(".shift-bar .led");
  const gearDisplay = document.getElementById("gearDisplay");
  const statusText = document.getElementById("statusText");
  const reactorProgress = document.getElementById("reactorProgress");
  const loaderPwm = document.getElementById("loaderPwm");
  const loaderPing = document.getElementById("loaderPing");
  const waveBars = document.querySelectorAll(".loader-wave-bars .w-bar");

  if (!loader) return;

  const minRPM = 1200;
  const maxRPM = 9450;
  const totalDuration = 1400; // 1.4 segundos de secuencia cinemática
  const updateInterval = 20;
  const totalSteps = totalDuration / updateInterval;
  let currentStep = 0;

  const circumference = 515; // 2 * PI * 82 ≈ 515.2

  const timer = setInterval(() => {
    currentStep++;
    const progress = Math.min(1.0, currentStep / totalSteps);
    const easedProgress = Math.pow(progress, 1.6);

    // 1. Renderizado de RPMs y PWM
    const currentRPM = Math.floor(minRPM + (maxRPM - minRPM) * easedProgress);
    if (rpmValue) rpmValue.textContent = currentRPM.toString().padStart(4, "0");
    
    const currentPwm = Math.floor(easedProgress * 100);
    if (loaderPwm) loaderPwm.textContent = `${currentPwm}%`;

    // 2. Anillo de Progreso Circular SVG
    if (reactorProgress) {
      const offset = circumference - (easedProgress * circumference);
      reactorProgress.style.strokeDashoffset = offset;
    }

    // 3. Encendido Dinámico de LEDs
    const activeLeds = Math.floor(easedProgress * (leds.length + 1));
    leds.forEach((led, idx) => {
      if (idx < activeLeds) {
        led.classList.add("active");
      }
    });

    // 4. Ecualizador de Barras de Onda de Telemetría
    waveBars.forEach((bar, idx) => {
      const barHeight = Math.floor(4 + Math.random() * 14 * easedProgress);
      bar.style.height = `${barHeight}px`;
      if (easedProgress > 0.2) bar.classList.add("active");
    });

    // 5. Secuencia de Estados en Terminal
    if (easedProgress > 0.85) {
      if (gearDisplay) gearDisplay.textContent = "GEAR: 4";
      if (statusText) statusText.textContent = "SYSTEM READY // HYPERDRIVE LAUNCH";
      if (loaderPing) loaderPing.textContent = "8ms";
    } else if (easedProgress > 0.55) {
      if (gearDisplay) gearDisplay.textContent = "GEAR: 3";
      if (statusText) statusText.textContent = "ENGAGING APEX PRO HYPERDRIVE...";
      if (loaderPing) loaderPing.textContent = "10ms";
    } else if (easedProgress > 0.25) {
      if (gearDisplay) gearDisplay.textContent = "GEAR: 2";
      if (statusText) statusText.textContent = "SYNCING 5.8 GHz FPV VIDEO FEED...";
      if (loaderPing) loaderPing.textContent = "11ms";
    }

    // 6. Cierre y Transición Suave
    if (currentStep >= totalSteps) {
      clearInterval(timer);
      leds.forEach(led => led.classList.add("active"));
      if (reactorProgress) reactorProgress.style.strokeDashoffset = 0;

      setTimeout(() => {
        loader.classList.add("hidden");
      }, 150);
    }
  }, updateInterval);
});

// ==========================================================================
// CONTROLADOR DEL MODAL DE LOGIN (GLOBAL)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const loginModal = document.getElementById('loginModal');
    const openLoginBtn = document.getElementById('openLoginBtn');
    const closeLoginBtn = document.getElementById('closeLoginBtn');
    const loginForm = document.getElementById('loginForm');
    const googleLoginBtn = document.getElementById('googleLoginBtn');

    if (openLoginBtn && loginModal) {
        // Abrir modal
        openLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Bloquear scroll
        });

        // Cerrar modal (botón X)
        if (closeLoginBtn) {
            closeLoginBtn.addEventListener('click', () => {
                loginModal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Cerrar al hacer clic fuera del card
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Simulación de Login Estándar
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = document.getElementById('login-email').value;
                alert(`[SISTEMA APEX]: Enlazando telemetría para el piloto ${email}... Acceso concedido.`);
                loginModal.classList.remove('active');
                document.body.style.overflow = '';
                loginForm.reset();
            });
        }

        // Simulación de Login Google
        if (googleLoginBtn) {
            googleLoginBtn.addEventListener('click', () => {
                alert('[SISTEMA APEX]: Redirigiendo a servicios de autenticación de Google...');
                setTimeout(() => {
                    alert('[SISTEMA APEX]: Conexión exitosa. Bienvenido, Piloto.');
                    loginModal.classList.remove('active');
                    document.body.style.overflow = '';
                }, 1000);
            });
        }
    }
});

// ==========================================================================
// CONTROLADOR DEL MENÚ HAMBURGUESA MÓVIL
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuBtn && navMenu) {
        // Alternar Menú
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });

        // Manejo de desplegables en móvil
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    const parent = link.parentElement;
                    if (parent.classList.contains('has-dropdown')) {
                        e.preventDefault();
                        parent.classList.toggle('mobile-dropdown-active');
                    }
                }
            });
        });

        // Cerrar menú al hacer click fuera
        document.addEventListener('click', (e) => {
            if (!mobileMenuBtn.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                if (icon) icon.classList.replace('fa-times', 'fa-bars');
            }
        });
    }
});

// ==========================================================================
// CONTROLADOR DEL PASAPORTE DE PILOTO (FIA-APEX SUPERLICENSE)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const pilotData = {
        cyberracer: {
            idTag: 'APX-2026-COL-0084',
            callsign: 'CyberRacer_X',
            realName: 'Alex Silva R. • Bogotá, COL',
            tier: 'APEX S-CLASS PRO LICENSED',
            photo: 'assets/img/team/pilot_1.png',
            elo: '1,250 PTS',
            wins: '14 WINS',
            podiums: '26 PODIOS',
            bestLap: '33.980s',
            channel: 'CH-R1 (5658 MHz)',
            team: 'Redline Dynamics FPV',
            qrString: 'PASS: APX-LAN-8491-07'
        },
        kaizen: {
            idTag: 'APX-2026-COL-0012',
            callsign: 'KAIZEN-01',
            realName: 'Alejandro Silva • Medellín, COL',
            tier: 'APEX S-CLASS MASTER',
            photo: 'assets/img/team/pilot_2.png',
            elo: '1,180 PTS',
            wins: '12 WINS',
            podiums: '22 PODIOS',
            bestLap: '34.110s',
            channel: 'CH-R2 (5695 MHz)',
            team: 'Apex Factory Racing',
            qrString: 'PASS: APX-LAN-1285-01'
        },
        valkyrie: {
            idTag: 'APX-2026-COL-0099',
            callsign: 'VALKYRIE-09',
            realName: 'Elena Rostova • Bogotá, COL',
            tier: 'APEX S-CLASS PRO LICENSED',
            photo: 'assets/img/team/pilot_1.png',
            elo: '1,090 PTS',
            wins: '9 WINS',
            podiums: '18 PODIOS',
            bestLap: '34.890s',
            channel: 'CH-R3 (5732 MHz)',
            team: 'Ghost Racing Team',
            qrString: 'PASS: APX-LAN-9921-09'
        }
    };

    const chipBtns = document.querySelectorAll('.btn-chip-pilot');
    if (chipBtns.length > 0) {
        chipBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                chipBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const key = btn.getAttribute('data-pilot');
                const data = pilotData[key];
                if (!data) return;

                const passIdTag = document.getElementById('passIdTag');
                const passCallsign = document.getElementById('passportCallsign');
                const passRealName = document.getElementById('passportRealName');
                const passTier = document.getElementById('passportTier');
                const passPhoto = document.getElementById('passportPhoto');
                const passEloVal = document.getElementById('passEloVal');
                const passWinsVal = document.getElementById('passWinsVal');
                const passPodiumsVal = document.getElementById('passPodiumsVal');
                const passBestLapVal = document.getElementById('passBestLapVal');
                const passChannelVal = document.getElementById('passChannelVal');
                const passTeamVal = document.getElementById('passTeamVal');
                const passQrString = document.getElementById('passQrString');

                if (passIdTag) passIdTag.textContent = data.idTag;
                if (passCallsign) passCallsign.textContent = data.callsign;
                if (passRealName) passRealName.textContent = data.realName;
                if (passTier) passTier.textContent = data.tier;
                if (passPhoto) passPhoto.src = data.photo;
                if (passEloVal) passEloVal.textContent = data.elo;
                if (passWinsVal) passWinsVal.textContent = data.wins;
                if (passPodiumsVal) passPodiumsVal.textContent = data.podiums;
                if (passBestLapVal) passBestLapVal.textContent = data.bestLap;
                if (passChannelVal) passChannelVal.textContent = data.channel;
                if (passTeamVal) passTeamVal.textContent = data.team;
                if (passQrString) passQrString.textContent = data.qrString;
            });
        });
    }
});

// ==========================================================================
// CONTROLADOR DE LA TIENDA OFICIAL & RECOMPENSAS DE PODIO
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Filtros por Categoría
    const storeFilters = document.querySelectorAll('.store-filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    if (storeFilters.length > 0) {
        storeFilters.forEach(filterBtn => {
            filterBtn.addEventListener('click', () => {
                storeFilters.forEach(b => b.classList.remove('active'));
                filterBtn.classList.add('active');

                const category = filterBtn.getAttribute('data-category');
                productCards.forEach(card => {
                    const cardCat = card.getAttribute('data-category');
                    if (category === 'all' || cardCat === category) {
                        card.style.display = 'flex';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // 2. Modal de Compra / Canje Próximamente
    const storeModal = document.getElementById('storeModal');
    const closeStoreModalBtn = document.getElementById('closeStoreModalBtn');
    const dismissStoreModalBtn = document.getElementById('dismissStoreModalBtn');
    const storeModalTitle = document.getElementById('storeModalTitle');
    const storeModalDesc = document.getElementById('storeModalDesc');

    const openStoreModal = (productName, costText, isPoints) => {
        if (!storeModal) return;

        if (storeModalTitle) {
            storeModalTitle.textContent = `${productName.toUpperCase()}`;
        }
        if (storeModalDesc) {
            storeModalDesc.innerHTML = `
                El producto <strong>"${productName}"</strong> con valor de <strong>${costText}</strong> se encuentra actualmente en fase de prototipado y desarrollo.<br><br>
                ${isPoints 
                    ? '¡Tus <strong>2,450 Apex Points de Podio</strong> se encuentran registrados en tu cuenta para canje inmediato en el lanzamiento oficial!' 
                    : 'La pasarela de pago con dinero real se habilitará junto al stock oficial en la próxima fase del proyecto.'}
            `;
        }
        storeModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeStoreModal = () => {
        if (storeModal) {
            storeModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    document.querySelectorAll('.btn-buy-points').forEach(btn => {
        btn.addEventListener('click', () => {
            const prod = btn.getAttribute('data-product') || 'Artículo';
            const cost = btn.getAttribute('data-cost') || 'Puntos';
            openStoreModal(prod, cost, true);
        });
    });

    document.querySelectorAll('.btn-buy-usd').forEach(btn => {
        btn.addEventListener('click', () => {
            const prod = btn.getAttribute('data-product') || 'Artículo';
            const cost = btn.getAttribute('data-cost') || '$USD';
            openStoreModal(prod, cost, false);
        });
    });

    if (closeStoreModalBtn) closeStoreModalBtn.addEventListener('click', closeStoreModal);
    if (dismissStoreModalBtn) dismissStoreModalBtn.addEventListener('click', closeStoreModal);

    if (storeModal) {
        storeModal.addEventListener('click', (e) => {
            if (e.target === storeModal) closeStoreModal();
        });
    }
});

// ==========================================================================
// CONTROLADOR DEL APEX AI TELEMETRY COACH & PADDOCK COPILOT
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const aiModal = document.getElementById('aiCoachModal');
    const aiLauncher = document.getElementById('aiCoachLauncher');
    const navAiBtn = document.getElementById('navAiCoachBtn');
    const closeAiBtn = document.getElementById('closeAiCoachBtn');
    const aiChatForm = document.getElementById('aiChatForm');
    const aiChatInput = document.getElementById('aiChatInput');
    const aiChatMessages = document.getElementById('aiChatMessages');
    const modeBtns = document.querySelectorAll('.ai-mode-btn');
    const promptChips = document.querySelectorAll('.ai-prompt-chip');

    let activeAiMode = 'telemetry';

    // 1. Abrir y Cerrar Modal
    const openAiModal = () => {
        if (aiModal) {
            aiModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            if (aiChatInput) setTimeout(() => aiChatInput.focus(), 100);
        }
    };

    const closeAiModal = () => {
        if (aiModal) {
            aiModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    if (aiLauncher) aiLauncher.addEventListener('click', openAiModal);
    if (navAiBtn) navAiBtn.addEventListener('click', openAiModal);
    if (closeAiBtn) closeAiBtn.addEventListener('click', closeAiModal);

    if (aiModal) {
        aiModal.addEventListener('click', (e) => {
            if (e.target === aiModal) closeAiModal();
        });
    }

    // 2. Cambio de Pestañas / Modos
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeAiMode = btn.getAttribute('data-mode') || 'telemetry';

            let modeNotice = "";
            if (activeAiMode === 'telemetry') {
                modeNotice = "🏎️ **Modo Activo: Telemetría & Ghost Sectors.** Listo para analizar deltas de vuelta, velocidad de ápice y puntos de frenada del chasis Zero-1.";
            } else if (activeAiMode === 'paddock') {
                modeNotice = "🛠️ **Modo Activo: Setup & Rulebook.** Consulta sobre peso oficial en báscula (482g ±5g), frecuencia FPV 5.8 GHz (CH-R1 5658 MHz) o batería LiPo 2S 100C.";
            } else if (activeAiMode === 'quick') {
                modeNotice = "📊 **Diagnóstico Rápido de Pista:**\n• Sector 1: Frenada en 14.5m (-0.12s)\n• Sector 2: Vértice a 48 km/h (+0.04s)\n• Sector 3: Boost activado al salir de C4 (ÓPTIMO)\n• Tiempo Estimado: 34.180s (Ritmo de Podio)";
            }

            appendAiMessage(modeNotice);
        });
    });

    // 3. Renderizado de Mensajes en el Chat
    function appendUserMessage(text) {
        if (!aiChatMessages) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = 'ai-message msg-user';
        msgDiv.innerHTML = `
            <div class="msg-avatar"><i class="fa-solid fa-user"></i></div>
            <div class="msg-bubble">
                <div class="msg-sender">PILOTO</div>
                <div class="msg-text">${escapeHtml(text)}</div>
            </div>
        `;
        aiChatMessages.appendChild(msgDiv);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    }

    function appendAiMessage(rawText) {
        if (!aiChatMessages) return;
        const msgDiv = document.createElement('div');
        msgDiv.className = 'ai-message msg-ai';
        
        const formattedHtml = formatAiResponse(rawText);

        msgDiv.innerHTML = `
            <div class="msg-avatar"><i class="fa-solid fa-robot"></i></div>
            <div class="msg-bubble">
                <div class="msg-sender">APEX AI COACH</div>
                <div class="msg-text"></div>
            </div>
        `;
        aiChatMessages.appendChild(msgDiv);
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

        const textContainer = msgDiv.querySelector('.msg-text');
        
        // Efecto de tipeo cinemático tipo HUD
        let index = 0;
        const plainText = formattedHtml;
        textContainer.innerHTML = plainText; // Render directo con formato rico
        aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
    }

    function escapeHtml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function formatAiResponse(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
    }

    // 4. Base de Conocimiento Inteligente Integrada (Client-Side NLP)
    function generateLocalAiResponse(queryText) {
        const q = queryText.toLowerCase();

        if (q.includes('sector') || q.includes('curva') || q.includes('vuelta') || q.includes('tiempo') || q.includes('fren')) {
            return "📊 **Análisis de Telemetría (Sector Deltas):** Para optimizar tus vueltas en el circuito Zero-1, anticipa la frenada en la horquilla del Sector 1 a 14.5m del vértice. En el Sector 2 (eses rápidas), mantén un 45% de acelerador constante sin soltar para aprovechar la sustentación aerodinámica y ganar ~0.25s contra el Ghost Lap.";
        }
        if (q.includes('peso') || q.includes('reglamento') || q.includes('báscula') || q.includes('bascula') || q.includes('chasis') || q.includes('zero-1')) {
            return "⚖️ **Reglamento Técnico FIA-Apex (Chasis Zero-1):** El peso reglamentario oficial en báscula es de **482g** con una tolerancia máxima de **±5g**. El chasis debe ser impreso en filamento **PETG Carbon**, montando el motor Brushless estandarizado de 3500KV con relación de piñón/corona 19T/48T.";
        }
        if (q.includes('fpv') || q.includes('frecuencia') || q.includes('canal') || q.includes('video') || q.includes('5.8')) {
            return "📡 **Setup de Transmisión FPV 5.8 GHz:** La frecuencia oficial para la grilla de teleoperación LAN es el canal **CH-R1 (5658 MHz)** a 25mW de potencia. Asegúrate de que la antena circular polarizada esté a 90° respecto al suelo para evitar sombras de señal en curvas cerradas.";
        }
        if (q.includes('batería') || q.includes('bateria') || q.includes('lipo') || q.includes('voltaje')) {
            return "🔋 **Gestión de Batería LiPo:** Las especificaciones oficiales exigen paquetes **LiPo 2S 7.4V de 1500mAh 100C**. La alarma de telemetría de corte de seguridad se dispara automáticamente a los 3.3V por celda (6.6V totales) para proteger el variador PWM.";
        }
        if (q.includes('boost') || q.includes('nitro') || q.includes('turbo')) {
            return "⚡ **Estrategia de Boost:** Dispones de 1 activación de Boost Nitro (3.0s) por stint de carrera. El momento óptimo de activación es al salir de la curva 4 encarando la recta principal, cuando la telemetría registra > 80% de tracción en el eje trasero.";
        }
        if (q.includes('licencia') || q.includes('superlicencia') || q.includes('elo') || q.includes('puntos')) {
            return "🏆 **Superlicencia FIA-Apex & Ranking ELO:** Los pilotos inician en Clase C con 1,000 Puntos ELO. Para ascender a S-Class Pro requieres superar los 1,200 Puntos ELO, registrar al menos 10 podios oficiales y mantener 12/12 puntos de superlicencia limpios sin penalizaciones de boxes.";
        }
        if (q.includes('hola') || q.includes('buenas') || q.includes('inicio')) {
            return "👋 **¡Hola, Piloto!** Estoy listo para asistirte en boxes. Puedes preguntarme sobre telemetría de pista, cómo calibrar tu chasis Zero-1 o consultar el reglamento de los próximos torneos.";
        }

        return `🤖 **Apex AI Telemetry Engine:** He procesado tu consulta: *"${queryText}"*. Nuestro enlace LAN de telemetría está activo a < 12ms. Puedes consultar datos sobre trazadas óptimas, configuración del chasis Zero-1 PETG Carbon o cómo clasificar a los torneos oficiales.`;
    }

    // 5. Envío de Consultas (con intento REST y fallback NLP instantáneo)
    async function processUserQuery(userText) {
        if (!userText || !userText.trim()) return;
        const cleanText = userText.trim();
        appendUserMessage(cleanText);

        try {
            const res = await fetch('/api/ai-coach/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: cleanText, mode: activeAiMode })
            });
            if (res.ok) {
                const data = await res.json();
                appendAiMessage(data.response || generateLocalAiResponse(cleanText));
                return;
            }
        } catch (e) {
            // Fallback silencioso y fluido al motor local
        }

        // Respuesta local si el servidor no está corriendo
        setTimeout(() => {
            appendAiMessage(generateLocalAiResponse(cleanText));
        }, 180);
    }

    if (aiChatForm) {
        aiChatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = aiChatInput.value;
            aiChatInput.value = '';
            processUserQuery(val);
        });
    }

    // 6. Chips de Sugerencias Rápidas
    promptChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const prompt = chip.getAttribute('data-prompt');
            if (prompt) processUserQuery(prompt);
        });
    });
});

