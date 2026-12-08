/* menu right */

document.addEventListener("DOMContentLoaded", () => {
    const menuRight = document.getElementById("menuRight");
    const toggleBtn = document.getElementById("menuToggleBtn");
    const robotFace = document.getElementById("face_robot");

    if (!menuRight || !toggleBtn) return;

    function setMenuState(isOpen) {
        menuRight.classList.toggle("is-menu-open", isOpen);
        toggleBtn.setAttribute("aria-expanded", String(isOpen));

        // Dispara un evento personalizado para que el brazo sepa cuándo salir o guardarse
        document.dispatchEvent(new CustomEvent("portfolio:menuToggle", {
            detail: { isOpen }
        }));

        if (isOpen) {
            // Simula el instante en que el brazo "le da" al botón/menú
            setTimeout(() => {
                menuRight.classList.add("is-menu-hit");
                setTimeout(() => menuRight.classList.remove("is-menu-hit"), 180);
            }, 140);
        }
    }

    toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !menuRight.classList.contains("is-menu-open");
        setMenuState(willOpen);
    });

    // Cerrar al hacer clic fuera del menú
    document.addEventListener("click", (e) => {
    const resumeModal = document.getElementById("resume-modal");
    const clickedInsideModal = resumeModal && resumeModal.contains(e.target);

    if (menuRight.classList.contains("is-menu-open") && !menuRight.contains(e.target) && !clickedInsideModal) {
        setMenuState(false);
    }
    });

    // Cerrar con Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menuRight.classList.contains("is-menu-open")) {
            setMenuState(false);
        }
    });

    // Mensajes del robot para el botón y los links del menú desplegable
    if (robotFace) {
        const originalMsg = robotFace.getAttribute("data-message");
        const menuMsgTargets = menuRight.querySelectorAll("[data-message]");

        menuMsgTargets.forEach((el) => {
            el.addEventListener("mouseenter", () => {
                const newMsg = el.getAttribute("data-message");
                if (newMsg) {
                    robotFace.setAttribute("data-message", newMsg);
                    robotFace.classList.add("robot-speaking");
                }
            });

            el.addEventListener("mouseleave", () => {
                robotFace.classList.remove("robot-speaking");
                robotFace.setAttribute("data-message", originalMsg);
            });
        });
    }
});

/* Dynamic robot */
const cube = document.querySelector('.cube');
const faces = document.querySelectorAll('.face');

// 1. CONTROL POR MOVIMIENTO (Sin rotación automática)
window.addEventListener('mousemove', (e) => {
    // Robot Percent
    const x = (e.clientX / window.innerWidth - 0.5) * 45; // Max 30 grados
    const y = (e.clientY / window.innerHeight - 0.5) * -30;

    // Responsive Percent
    const isMobile = window.innerWidth <= 768;
    const scale = isMobile ? 'scale(0.6)' : 'scale(1)';

    cube.style.transform = `${scale} rotateX(${y}deg) rotateY(${x}deg)`;
});

// 2. CONTROL POR CLIC (Interactividad de las caras)
faces.forEach(face => {
    face.addEventListener('click', () => {
        const faceName = face.innerText; // O usa un atributo data-project
        
        // Ejemplo de acción: Redirigir según la cara
        if(faceName === "1") {
            console.log("Cargando proyecto NESCAFÉ...");
            // window.location.href = "url-de-tu-proyecto";
        }
        
        // Efecto visual de feedback
        face.style.transform += " scale(0.9)";
        setTimeout(() => face.style.transform = face.style.transform.replace(" scale(0.9)", ""), 100);
    });
});

/* Robot is angry */
document.addEventListener("DOMContentLoaded", () => {
    const robotFace = document.getElementById("face_robot");

    if (robotFace) {
        robotFace.addEventListener("click", () => {
            robotFace.classList.add("is-angry");
            if (typeof playRobotAngrySound === "function") {
                playRobotAngrySound();
            }
            setTimeout(() => {
                robotFace.classList.remove("is-angry");
                robotFace.style.transform = "rotateY(0deg) translateZ(102px)";
            }, 700); 
        });
    }
});

/* Robot is sleeping (Inactividad) */
document.addEventListener("DOMContentLoaded", () => {
    const robotFace = document.getElementById("face_robot");
    if (!robotFace) return;

    let inactivityTimer;
    const idleTimeLimit = 5000; // 

    function startInactivityTimer() {
        clearTimeout(inactivityTimer);
        inactivityTimer = setTimeout(() => {
            robotFace.classList.add("is-sleeping");
            if (typeof playRobotSleepingSound === "function") {
                playRobotSleepingSound();
            }
            console.log("El robot se ha dormido por inactividad.");
        }, idleTimeLimit);
    }

    function resetInactivity() {
        if (robotFace.classList.contains("is-sleeping")) {
            robotFace.classList.remove("is-sleeping");
            if (typeof playRobotSleepingSound === "function") {
                playRobotSleepingSound();
            }
            console.log("El robot se ha despertado.");
        }
        startInactivityTimer();
    }

    // Usamos eventos más estables para no reiniciar el contador por cada microrregla del mouse:
    window.addEventListener("click", resetInactivity);
    
    // Opcional: si quieres que el mouse mueva el contador, usamos un intervalo para que no sature
    let mouseMovedRecently = false;
    window.addEventListener("mousemove", () => {
        if (!mouseMovedRecently) {
            mouseMovedRecently = true;
            resetInactivity();
            setTimeout(() => { mouseMovedRecently = false; }, 1000); // Solo registra movimiento de mouse 1 vez por segundo
        }
    });

    // Arrancamos el contador inicial
    startInactivityTimer();
});

document.addEventListener("DOMContentLoaded", () => {
    const robotFace = document.getElementById("face_robot");
    
    // Guardamos el mensaje inicial para recuperarlo después
    const originalMsg = robotFace.getAttribute("data-message");

    // Seleccionamos TODO lo que tenga un mensaje: proyectos, links y el H1
    const interactiveElements = document.querySelectorAll(".project-item, .menuRight a, .home h1");

    interactiveElements.forEach(el => {
        el.addEventListener("mouseenter", () => {
            const newMsg = el.getAttribute("data-message");
            if (newMsg) {
                robotFace.setAttribute("data-message", newMsg);
                robotFace.classList.add("robot-speaking");
                if (typeof playRobotTalkingSound === "function") {
                    playRobotTalkingSound();
                }
            }
        });

        el.addEventListener("mouseleave", () => {
            robotFace.classList.remove("robot-speaking");
            // Recuperamos el mensaje de bienvenida original
            robotFace.setAttribute("data-message", originalMsg);
        });
    });
});

/* BLASTER */

/* Front-Facing Dual 3-Barrel Blasters */
document.addEventListener("DOMContentLoaded", () => {
    const boxes = Array.from(
        document.querySelectorAll(".project-item, .project-card, .box")
    );
    const blasters = [
        document.getElementById("cssBlasterLeft"),
        document.getElementById("cssBlasterRight")
    ].filter(Boolean);
    const projectilesContainer = document.getElementById("blasterProjectiles");

    const poseClasses = [
        "pose-center",
        "pose-semi-left",
        "pose-semi-right",
        "pose-corner-left",
        "pose-corner-right"
    ];

    let poseTimeout = null;

    function setPose(poseClass, duration = 700) {
        document.body.classList.remove(...poseClasses);

        if (poseTimeout) {
            clearTimeout(poseTimeout);
            poseTimeout = null;
        }

        if (poseClass) {
            document.body.classList.add(poseClass);
            poseTimeout = setTimeout(() => {
                document.body.classList.remove(...poseClasses);
                poseTimeout = null;
            }, duration);
        }
    }

    function getBlasterCenter(blaster) {
        const rect = blaster.getBoundingClientRect();
        let offsetX = 0;
        let offsetY = 0;

        if (blaster.id === "cssBlasterLeft") {
            offsetX = -900;
            offsetY = -100;
        } else if (blaster.id === "cssBlasterRight") {
            offsetX = -900;
            offsetY = -100;
        }

        return {
            originX: rect.left + rect.width / 2 + offsetX,
            originY: rect.top + rect.height / 2 + offsetY
        };
    }

    function getTargetCenter(box, idx = -1) {
        const rect = box.getBoundingClientRect();
        let offsetX = 0;
        let offsetY = 0;

        if (box.classList.contains("project1")) {
            offsetX = -1100;
            offsetY = 0;
        } else if (box.classList.contains("project2")) {
            offsetX = -1000;
            offsetY = 0;
        } else if (box.classList.contains("project3")) {
            offsetX = -900;
            offsetY = 0;
        } else if (box.classList.contains("project4")) {
            offsetX = -800;
            offsetY = 0;
        } else if (box.classList.contains("project5")) {
            offsetX = -700;
            offsetY = 0;
        }

        return {
            endX: rect.left + rect.width / 2 + offsetX,
            endY: rect.top + rect.height / 2 + offsetY
        };
    }

    function aimBlasterFront(blaster, targetX, targetY) {
        const { originX, originY } = getBlasterCenter(blaster);

        const dx = targetX - originX;
        const dy = targetY - originY;

        // Clamp 3D tilt so barrels always stay facing forward toward the viewer
        const maxTilt = 26;
        const rotY = Math.max(-maxTilt, Math.min(maxTilt, (dx / window.innerWidth) * 55));
        const rotX = Math.max(-maxTilt, Math.min(maxTilt, -(dy / window.innerHeight) * 55));

        blaster.style.setProperty("--aim-y", `${rotY.toFixed(1)}deg`);
        blaster.style.setProperty("--aim-x", `${rotX.toFixed(1)}deg`);

        return { originX, originY };
    }

    function triggerRecoil(blaster) {
        blaster.classList.remove("is-firing");
        void blaster.offsetWidth;
        blaster.classList.add("is-firing");

        setTimeout(() => {
            blaster.classList.remove("is-firing");
        }, 140);
    }

    function spawnOrb(startX, startY, endX, endY, withImpact = false, targetBox = null) {
        if (!projectilesContainer) return;

        const orb = document.createElement("div");
        orb.className = "plasma-orb";
        orb.style.left = `${startX}px`;
        orb.style.top = `${startY}px`;
        projectilesContainer.appendChild(orb);

         // Scales up as it travels "forward" toward the viewer/cards
        const anim = orb.animate(
            [
                {
                    left: `${startX}px`,
                    top: `${startY}px`,
                    opacity: 1,
                    transform: "translate(-50%, -50%) scale(0.75)"
                },
                {
                    left: `${endX}px`,
                    top: `${endY}px`,
                    opacity: 0.95,
                    transform: "translate(-50%, -50%) scale(1.0)"
                }
            ],
            {
                duration: 280,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)"
            }
        );

        anim.onfinish = () => {
            orb.remove();
            if (withImpact) {
                spawnImpact(endX, endY, targetBox);
                if (targetBox) {
                    targetBox.classList.add("is-opened");
                }
            }
        };
    }

    function fireDualVolley(targetX, targetY, targetBox = null) {
        if (!blasters.length) return;

        if (typeof playBlasterSound === "function") {
            playBlasterSound();
        }

        const barrelOffsets = [
            { x: 0, y: -14 },
            { x: -14, y: 12 },
            { x: 14, y: 12 }
        ];

        blasters.forEach((blaster, bIdx) => {
            aimBlasterFront(blaster, targetX, targetY);

            setTimeout(() => {
                const { originX, originY } = getBlasterCenter(blaster);
                triggerRecoil(blaster);

                barrelOffsets.forEach((offset, i) => {
                    const sx = originX + offset.x;
                    const sy = originY + offset.y;
                    const tx = targetX + offset.x * 0.12;
                    const ty = targetY + offset.y * 0.12;
                    const isLeadShot = bIdx === 0 && i === 0;

                    setTimeout(() => {
                        spawnOrb(sx, sy, tx, ty, isLeadShot, targetBox);
                    }, i * 45);
                });
            }, bIdx * 80);
        });
    }

    if (boxes.length) {
        const centerIdx = Math.floor(boxes.length / 2);

        boxes.forEach((box, idx) => {
            box.addEventListener("click", () => {
                const diff = idx - centerIdx;
                const step = Math.abs(diff);

                if (step === 0) {
                    setPose("pose-center");
                } else if (step === 1) {
                    setPose(diff < 0 ? "pose-semi-left" : "pose-semi-right");
                } else {
                    setPose(diff < 0 ? "pose-corner-left" : "pose-corner-right");
                }

                // Espera un frame para leer la posición real ya con la pose aplicada
                requestAnimationFrame(() => {
                    const { endX, endY } = getTargetCenter(box, idx);
                    fireDualVolley(endX, endY, box);
                });
            });
        });
    }

    /* Boxing Craking */

    const CRACK_IMAGES = [
        "Images/Robot/Cracking/1crack.svg",
        "Images/Robot/Cracking/2crack.svg",
        "Images/Robot/Cracking/3crack.svg",
        "Images/Robot/Cracking/4crack.svg"
    ];

    const CRACK_SLOTS = [
        { left: "22%", top: "25%", rot: "-18deg", scale: 0.95 },
        { left: "74%", top: "30%", rot: "28deg",  scale: 1.05 },
        { left: "48%", top: "68%", rot: "-8deg",  scale: 1.1 },
        { left: "28%", top: "72%", rot: "42deg",  scale: 0.9 },
        { left: "72%", top: "70%", rot: "-35deg", scale: 1.0 },
        { left: "50%", top: "38%", rot: "14deg",  scale: 1.15 }
    ];

    const MAX_CRACKS_BEFORE_BREAK = 7;

    function getCracksLayer(targetBox) {
        let layer = targetBox.querySelector(".box-cracks-layer");
        if (!layer) {
            layer = document.createElement("div");
            layer.className = "box-cracks-layer";
            targetBox.appendChild(layer);
        }
        return layer;
    }

    function applyBoxCrack(targetBox) {
        if (!targetBox) return;

        if (
            targetBox.classList.contains("is-shattering") ||
            targetBox.classList.contains("is-rebuilding")
        ) {
            return;
        }

        const currentHits = Number(targetBox.dataset.crackHits || 0) + 1;
        targetBox.dataset.crackHits = String(currentHits);
        console.log("Grieta #" + currentHits + " en:", targetBox);

        const layer = getCracksLayer(targetBox);

        if (currentHits < MAX_CRACKS_BEFORE_BREAK) {
            if (typeof playCrackSound === "function") {
                playCrackSound();
            }

            const slot = CRACK_SLOTS[(currentHits - 1) % CRACK_SLOTS.length];
            const imgSrc = CRACK_IMAGES[(currentHits - 1) % CRACK_IMAGES.length];

            const crackImg = document.createElement("img");
            crackImg.src = imgSrc;
            crackImg.alt = "";
            crackImg.className = "box-crack-img";
            crackImg.style.left = slot.left;
            crackImg.style.top = slot.top;
            crackImg.style.transform = `translate(-50%, -50%) rotate(${slot.rot}) scale(${slot.scale})`;

            layer.appendChild(crackImg);
        } else {
            // 7º impacto: se rompe con sonido de cristal y desaparece
            if (typeof playGlassShatterSound === "function") {
                playGlassShatterSound();
            }

            targetBox.classList.add("is-shattering");
            console.log("ANIMACIÓN: is-shattering activa en", targetBox.className);

            setTimeout(() => {
                layer.innerHTML = "";
                targetBox.dataset.crackHits = "0";
                targetBox.classList.remove("is-shattering");
                targetBox.classList.add("is-rebuilding");
                console.log("ANIMACIÓN: is-rebuilding activa en", targetBox.className);

                if (typeof playRebuildSound === "function") {
                    playRebuildSound();
                }

                setTimeout(() => {
                    targetBox.classList.remove("is-rebuilding");
                }, 550);
            }, 460);
        }
    }

    function spawnImpact(x, y, targetBox = null) {
        const container =
            projectilesContainer || document.getElementById("blasterProjectiles");
        if (!container) return;

        const flash = document.createElement("div");
        flash.className = "plasma-impact";
        flash.style.left = `${x}px`;
        flash.style.top = `${y}px`;
        flash.style.transform = "translate(-50%, -50%) scale(0.4)";
        container.appendChild(flash);

        const anim = flash.animate(
            [
                { transform: "translate(-50%, -50%) scale(0.4)", opacity: 1 },
                { transform: "translate(-50%, -50%) scale(1.6)", opacity: 0 }
            ],
            { duration: 240, easing: "ease-out" }
        );

        anim.onfinish = () => flash.remove();

        if (targetBox && typeof applyBoxCrack === "function") {
            applyBoxCrack(targetBox);
        }
    }

    // Track clicks anywhere on the page so the barrels follow the robot's gaze
    document.addEventListener("click", (e) => {
        if (e.target.closest(".project-item, .project-card, .box")) return;
        blasters.forEach((blaster) => aimBlasterFront(blaster, e.clientX, e.clientY));
    });

        // Track cursor when menu is open
    window.addEventListener("mousemove", (e) => {
        if (!document.body.classList.contains("menu-is-open")) return;
        blasters.forEach((blaster) => aimBlasterFront(blaster, e.clientX, e.clientY));
    });
});

/* BLASTER SOUND */

let audioCtx = null;

function playBlasterSound() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    // Punchy laser pitch drop
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.16);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
}

function ensureAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!audioCtx) {
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }
    return audioCtx;
}

function playBlasterSound() {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Punchy laser pitch drop
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(760, now);
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.16);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
}

// Sonido al impactar y crear una grieta
function playCrackSound() {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.09);

    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.095);
}

// Sonido tipo rotura de cristal al desaparecer la box
function playGlassShatterSound() {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.34;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);

    // Ruido con decaimiento rápido y picos irregulares de cristal
    for (let i = 0; i < bufferSize; i++) {
        const t = i / bufferSize;
        const spike = Math.random() > 0.92 ? 2.2 : 1.0;
        data[i] = (Math.random() * 2 - 1) * spike * Math.pow(1 - t, 1.6);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.setValueAtTime(3400, now);
    bandpass.Q.setValueAtTime(1.8, now);

    const highpass = ctx.createBiquadFilter();
    highpass.type = "highpass";
    highpass.frequency.setValueAtTime(1400, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.26, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(bandpass);
    bandpass.connect(highpass);
    highpass.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + duration);

    // Pequeños tintineos agudos para reforzar el efecto cristalino
    [2650, 3920, 4880].forEach((freq, idx) => {
        const ping = ctx.createOscillator();
        const pingGain = ctx.createGain();
        ping.type = "sine";
        const startAt = now + idx * 0.035;
        ping.frequency.setValueAtTime(freq, startAt);
        ping.frequency.exponentialRampToValueAtTime(freq * 0.65, startAt + 0.08);

        pingGain.gain.setValueAtTime(0.06, startAt);
        pingGain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.085);

        ping.connect(pingGain);
        pingGain.connect(ctx.destination);
        ping.start(startAt);
        ping.stop(startAt + 0.09);
    });
}

// Sonido al reaparecer la box
function playRebuildSound() {
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.26);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.29);
}

/* ROBOT VOICE / MOOD SOUNDS */

function playRobotTalkingSound() {
    const ctx = typeof ensureAudioContext === "function" ? ensureAudioContext() : null;
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [520, 680, 590];

    notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const startAt = now + i * 0.045;

        osc.type = "square";
        osc.frequency.setValueAtTime(freq, startAt);

        gain.gain.setValueAtTime(0.04, startAt);
        gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.04);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startAt);
        osc.stop(startAt + 0.042);
    });
}

function playRobotAngrySound() {
    const ctx = typeof ensureAudioContext === "function" ? ensureAudioContext() : null;
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.linearRampToValueAtTime(95, now + 0.24);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(620, now);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.27);
}

function playRobotSleepingSound() {
    const ctx = typeof ensureAudioContext === "function" ? ensureAudioContext() : null;
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    // Suspiro/ronquido suave descendente
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(135, now + 0.55);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(500, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.6);
}

// Sonido para el preloader de la primera página
function playPreloaderSound() {
    const ctx = typeof ensureAudioContext === "function" ? ensureAudioContext() : null;
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [330, 440, 660];

    notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const startAt = now + idx * 0.09;

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, startAt);

        gain.gain.setValueAtTime(0.001, startAt);
        gain.gain.linearRampToValueAtTime(0.08, startAt + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.16);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startAt);
        osc.stop(startAt + 0.17);
    });
}


/* Dynamic text */
const textElement = document.querySelector(".dynamic-text");
const phrases = ["UX/UI_DESIGNER", "UX_SECURITY", "CREATIVE", "SELF_TOUGHT"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 130;

function type() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        // Borrando: quitamos un caracter
        textElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50; // Más rápido al borrar
    } else {
        // Escribiendo: añadimos un caracter
        textElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 150;
    }

    // Lógica de cambio de estado
    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pausa al terminar de escribir
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500; // Pausa antes de empezar la nueva palabra
    }

    //cambio de tama;o sourcing specialist

    if (currentPhrase === "SOURCING_SPECIALIST") {
    textElement.style.fontSize = "8vw";
    } else {
        textElement.style.fontSize = "10vw"; // El tamaño original para las otras
    }

    setTimeout(type, typeSpeed);
}

// Iniciar la animación
document.addEventListener("DOMContentLoaded", type);


/* Particles */
particlesJS("particles", {
  "particles": {
    "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
    "color": { "value": "#49ff7f" }, // Azul neón
    "shape": { "type": "circle" },
    "opacity": { "value": 0.5, "random": true },
    "size": { "value": 4, "random": true },
    "line_linked": { "enable": false }, //Lineas desactivadas
    "move": {
      "enable": true,
      "speed": 2,
      "direction": "top", // sube
      "random": true,
      "straight": false,
      "out_mode": "out"
    }
  },
  "interactivity": {
    "events": {
      "onhover": { "enable": true, "mode": "bubble" },
      "onclick": { "enable": true, "mode": "repulse" }
    },
    "modes": {
      "bubble": { "size": 6, "distance": 200 },
      "repulse": { "distance": 200 }
    }
  }
});


/* Overlay */

let on = (id) => {
    let overlay = document.getElementById(id);
    if (!overlay) return;

    // Start off-screen to the right and invisible
    setTimeout(() => {
        overlay.style.display = "flex";
        }, 550);
    
    overlay.style.opacity = "0";
    overlay.style.transform = "translateX(60px)";
    overlay.style.transition = "none";

    // Force reflow so starting styles apply before animating
    void overlay.offsetWidth;

    overlay.style.transition = "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease-out";

    requestAnimationFrame(() => {
        overlay.style.opacity = "1";
        overlay.style.transform = "translateX(0)";
    });
};

let off = (id) => {
    let overlay = document.getElementById(id);
    if (!overlay) return;

    overlay.style.transition = "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease-in";
    overlay.style.opacity = "0";
    overlay.style.transform = "translateX(60px)";

    setTimeout(() => {
        overlay.style.display = "none";
        overlay.style.transform = "";
    }, 300);
};

/* Lazy loading */
document.addEventListener("DOMContentLoaded", () => {
    const lazyBackgrounds = [].slice.call(document.querySelectorAll(".lazy-bg"));

    if ("IntersectionObserver" in window) {
        const bgObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Agrega la clase que tiene la URL de la imagen
                    entry.target.classList.add("lazy-background-loaded");
                    bgObserver.unobserve(entry.target); // Deja de vigilarlo
                }
            });
        });

        lazyBackgrounds.forEach((bg) => {
            bgObserver.observe(bg);
        });
    }
});

/* Carousel */
const raksusGalleries = {
  'journey': [
    { type: "image", src: "Images/Raksus/Journey Map.webp" },
    { type: "image", src: "Images/Raksus/Journey Map2.webp" },
    { type: "image", src: "Images/Raksus/Journey Map3.webp" },
    { type: "image", src: "Images/Raksus/Journey Map4.webp" }
  ],
  'research': [
    { type: "image", src: "Images/Raksus/Research/Screenshot_2.webp" },
    { type: "image", src: "Images/Raksus/Research/Screenshot_3.webp" },
    { type: "image", src: "Images/Raksus/Research/Screenshot_4.webp" },
    { type: "image", src: "Images/Raksus/Research/Screenshot_5.webp" },
    { type: "image", src: "Images/Raksus/Research/Screenshot_6.webp" },
    { type: "image", src: "Images/Raksus/Research/Screenshot_7.webp" },
    { type: "image", src: "Images/Raksus/Research/Screenshot_8.webp" },
    { type: "image", src: "Images/Raksus/Research/Screenshot_9.webp" },
    { type: "image", src: "Images/Raksus/Research/Screenshot_10.webp" },
    { type: "image", src: "Images/Raksus/Research/Screenshot_11.webp" },
    { type: "image", src: "Images/Raksus/Research/Screenshot_12.webp" }
  ],
  'survey': [
    { type: "image", src: "Images/Raksus/Survey/Portada Survey.webp" },
    { type: "image", src: "Images/Raksus/Survey/Portada Survey_ESP.webp" },
    { type: "image", src: "Images/Raksus/Survey/Question 1.webp" },
    { type: "image", src: "Images/Raksus/Survey/Question 2.webp" },
    { type: "image", src: "Images/Raksus/Survey/Question 3.webp" },
    { type: "image", src: "Images/Raksus/Survey/Question 4.webp" },
    { type: "image", src: "Images/Raksus/Survey/Question 5.webp" },
    { type: "image", src: "Images/Raksus/Survey/Question 6.webp" },
    { type: "image", src: "Images/Raksus/Survey/Question 7.webp" },
    { type: "image", src: "Images/Raksus/Survey/Question 8.webp" },
    { type: "image", src: "Images/Raksus/Survey/Question 9.webp" },
    { type: "image", src: "Images/Raksus/Survey/Question 10.webp" },
    { type: "image", src: "Images/Raksus/Survey/Resultados.webp" },
    { type: "image", src: "Images/Raksus/Survey/Resultados test 1.webp" },
    { type: "image", src: "Images/Raksus/Survey/Resultados test 2.webp" },
    { type: "image", src: "Images/Raksus/Survey/Resultados test 3.webp" },
    { type: "image", src: "Images/Raksus/Survey/Resultados test 4.webp" }
  ],
  'planos': [
    { type: "image", src: "Images/Raksus/Planos/Hardware Raksus.webp" },
    { type: "image", src: "Images/Raksus/Planos/Hardware created.webp" },
    { type: "image", src: "Images/Raksus/Planos/PortadaPlanos2.webp" },
    { type: "video", src: "Images/Raksus/Planos/HardwareRaksusVideo.mp4" }
  ],
  'RAKSUS_LANDINGPAGE': [
    { type: "image", src: "Images/Raksus/Landing/Eng/0.webp" },
    { type: "image", src: "Images/Raksus/Landing/Eng/1.webp" },
    { type: "image", src: "Images/Raksus/Landing/Eng/2.webp" },
    { type: "image", src: "Images/Raksus/Landing/Eng/3.webp" },
    { type: "image", src: "Images/Raksus/Landing/Eng/4.webp" },
    { type: "image", src: "Images/Raksus/Landing/Eng/5.webp" },
    { type: "image", src: "Images/Raksus/Landing/Eng/6.webp" },
    { type: "image", src: "Images/Raksus/Landing/Eng/7.webp" },
    { type: "image", src: "Images/Raksus/Landing/Spa/0.webp" },
    { type: "image", src: "Images/Raksus/Landing/Spa/1.webp" },
    { type: "image", src: "Images/Raksus/Landing/Spa/2.webp" },
    { type: "image", src: "Images/Raksus/Landing/Spa/3.webp" },
    { type: "image", src: "Images/Raksus/Landing/Spa/4.webp" },
    { type: "image", src: "Images/Raksus/Landing/Spa/5.webp" },
    { type: "image", src: "Images/Raksus/Landing/Spa/6.webp" },
    { type: "image", src: "Images/Raksus/Landing/Spa/7.webp" }
  ],
  'Nescafe_Journey_Map': [
    { type: "image", src: "Images/Nescafe/JourneyMap/Usuario 1.webp" },
    { type: "image", src: "Images/Nescafe/JourneyMap/Usuario 2.webp" },
    { type: "image", src: "Images/Nescafe/JourneyMap/Usuario 3.webp" },
    { type: "image", src: "Images/Nescafe/JourneyMap/Journey_Map.webp" }
  ],
    'Nescafe_Arquitecure': [
    { type: "image", src: "Images/Nescafe/Arquitectura/Arquitectura_Conductor1.webp" },
    { type: "image", src: "Images/Nescafe/Arquitectura/Arquitectura_Conductor2.webp" },
    { type: "image", src: "Images/Nescafe/Arquitectura/Arquitectura_Conductor3.webp" },
    { type: "image", src: "Images/Nescafe/Arquitectura/Arquitectura_Usuario1.webp" },
    { type: "image", src: "Images/Nescafe/Arquitectura/Arquitectura_Usuario2.webp" },
    { type: "image", src: "Images/Nescafe/Arquitectura/Arquitectura_Usuario3.webp" },
    { type: "image", src: "Images/Nescafe/AQDI.webp" }
  ],
    'Nescafe_Branding':[
    { type: "image", src: "Images/Nescafe/Branding/ReversionBag.webp" },
    { type: "image", src: "Images/Nescafe/Branding/ReversionHoodie.webp" },
  ],
    'Nescafe_CandyMockups1':[
    { type: "image", src: "Images/Nescafe/Nescafe_Candy/MockupsNCC_V1.webp" },
    { type: "image", src: "Images/Nescafe/Nescafe_Candy/MockupsNCC_V2.webp" },
    { type: "image", src: "Images/Nescafe/Nescafe_Candy/MockupsNOC_V1.webp" },
    { type: "image", src: "Images/Nescafe/Nescafe_Candy/MockupsNOC_V2.webp" },
  ],
    'Nescafe_CandyMockups2':[
    { type: "image", src: "Images/Nescafe/Nescafe_Candy/Cuadrados/M1.webp" },
    { type: "image", src: "Images/Nescafe/Nescafe_Candy/Cuadrados/M2.webp" },
    { type: "image", src: "Images/Nescafe/Nescafe_Candy/Cuadrados/M3.webp" },
    { type: "image", src: "Images/Nescafe/Nescafe_Candy/Redondos/M1.webp" },
    { type: "image", src: "Images/Nescafe/Nescafe_Candy/Redondos/M2.webp" },
    { type: "image", src: "Images/Nescafe/Nescafe_Candy/Redondos/M3.webp" },
  ],
    'TERESUELVO_ARQ':[
        { type: "image", src: "Images/Teresuelvo/Arquitectura/Usuario.webp" },
        { type: "image", src: "Images/Teresuelvo/Arquitectura/Lider de comunidad.webp" },
        { type: "image", src: "Images/Teresuelvo/Arquitectura/Alcaldia.webp" },
        { type: "image", src: "Images/Teresuelvo/Arquitectura/Diagrama1.webp" },
        { type: "image", src: "Images/Teresuelvo/Arquitectura/Diagrama2.webp" },
        { type: "image", src: "Images/Teresuelvo/Arquitectura/Diagrama3.webp" },
  ],
    'TERESUELVO_JOURNEY':[
        { type: "image", src: "Images/Teresuelvo/Journey/Journey_Map1.webp" },
        { type: "image", src: "Images/Teresuelvo/Journey/Journey_Map2.webp" },
        { type: "image", src: "Images/Teresuelvo/Journey/Journey_Map3.webp" },
  ],
    'TERESUELVO_BRANDING':[
        { type: "image", src: "Images/Teresuelvo/Mockups/Mockup1.webp" },
        { type: "image", src: "Images/Teresuelvo/Mockups/Mockup4.webp" },
        { type: "image", src: "Images/Teresuelvo/Mockups/Mockup2.webp" },
        { type: "image", src: "Images/Teresuelvo/Mockups/Branding3.webp" },
  ],
    'TERESUELVO_LANDINGPAGE':[
        { type: "image", src: "Images/Teresuelvo/Landing/Eng/0.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Eng/1.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Eng/2.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Eng/3.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Eng/4.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Eng/5.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Eng/6.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Spa/0.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Spa/1.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Spa/2.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Spa/3.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Spa/4.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Spa/5.webp" },
        { type: "image", src: "Images/Teresuelvo/Landing/Spa/6.webp" },
    ],
    'SMARSHEETCASESPA':[
        { type: "image", src: "Images/smartsheet/case of study/SPA/1pag.webp" },
        { type: "image", src: "Images/smartsheet/case of study/SPA/2pag.webp" },
        { type: "image", src: "Images/smartsheet/case of study/SPA/3pag.webp" },
        { type: "image", src: "Images/smartsheet/case of study/SPA/4pag.webp" },
        { type: "image", src: "Images/smartsheet/case of study/SPA/5pag.webp" },
        { type: "image", src: "Images/smartsheet/case of study/SPA/6pag.webp" },
      ],
      'SMARSHEETCASEENG':[
        { type: "image", src: "Images/smartsheet/case of study/ENG/Pag 1.webp" },
        { type: "image", src: "Images/smartsheet/case of study/ENG/Pag 2.webp" },
        { type: "image", src: "Images/smartsheet/case of study/ENG/Pag 3.webp" },
        { type: "image", src: "Images/smartsheet/case of study/ENG/Pag 4.webp" },
        { type: "image", src: "Images/smartsheet/case of study/ENG/Pag 5.webp" },
        { type: "image", src: "Images/smartsheet/case of study/ENG/Pag 6.webp" },
      ]
};

// --- VARIABLES DE ESTADO ---
let carouselCurrentIndex = 0;
let currentGalleryKey = ''; 

// --- FUNCIONES ---

function openCarouselModal(index, galleryKey) {
  if (!raksusGalleries[galleryKey]) {
    console.error(`La galería '${galleryKey}' no está definida en JavaScript.`);
    return;
  }
  
  currentGalleryKey = galleryKey;
  carouselCurrentIndex = index;
  updateCarouselImage();

  const modal = document.getElementById('carousel-modal');
  if (modal) {
    // 1. Preparamos el estado inicial invisible y desplazado hacia abajo
    modal.style.display = "flex";
    modal.style.opacity = "0";
    modal.style.backgroundColor = "rgba(0, 0, 0, 0.7)";
    modal.style.backdropFilter = "blur(5px)";
    modal.style.transition = "opacity 0.35s ease-out";

    // Buscamos el contenedor interno del carrusel para darle efecto de zoom/subida
    let content = modal.querySelector('.carousel-content') || modal.firstElementChild;
    if (content) {
      content.style.transform = "translateY(30px) scale(0.95)";
      content.style.transition = "transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)";
    }

    // 2. Activamos la animación en el siguiente frame
    requestAnimationFrame(() => {
      modal.style.opacity = "1";
      if (content) {
        content.style.transform = "translateY(0) scale(1)";
      }
    });

    document.addEventListener('keydown', handleCarouselKeyPress);
  }
}

function closeCarouselModal(event) {
  const isClickOutside = event && event.target.classList.contains('carousel-modal');
  const isClickCloseBtn = event && event.target.classList.contains('carousel-close');

  if (!event || isClickOutside || isClickCloseBtn) {
    pauseCarouselVideo();

    const modal = document.getElementById('carousel-modal');
    if (modal) {
      modal.style.transition = "opacity 0.25s ease-in";
      modal.style.opacity = "0";

      let content = modal.querySelector('.carousel-content') || modal.firstElementChild;
      if (content) {
        content.style.transition = "transform 0.25s ease-in";
        content.style.transform = "translateY(20px) scale(0.95)";
      }

      setTimeout(() => {
        modal.style.display = "none";
        if (content) content.style.transform = "none";
      }, 250);

      document.removeEventListener('keydown', handleCarouselKeyPress);
      currentGalleryKey = '';
    }
  }
}

function updateCarouselImage() {
  const enlargedImg = document.getElementById('carousel-enlarged-image');
  const counter = document.getElementById('carousel-counter');

  if (enlargedImg && counter && currentGalleryKey) {
    const items = raksusGalleries[currentGalleryKey];
    const rawItem = items[carouselCurrentIndex];
    const item = typeof rawItem === 'string'
      ? { type: 'image', src: rawItem }
      : rawItem;

    const videoEl = getOrCreateCarouselVideo(enlargedImg);
    const activeMedia = item.type === 'video' ? videoEl : enlargedImg;
    const inactiveMedia = item.type === 'video' ? enlargedImg : videoEl;

    pauseCarouselVideo();

    if (inactiveMedia) {
      inactiveMedia.style.opacity = '0';
      inactiveMedia.style.display = 'none';
    }

    if (activeMedia) {
      activeMedia.style.transition = 'opacity 0.15s ease-in';
      activeMedia.style.opacity = '0';
    }

    setTimeout(() => {
      counter.textContent = `${carouselCurrentIndex + 1} / ${items.length}`;

      if (item.type === 'video' && videoEl) {
        enlargedImg.style.display = 'none';
        videoEl.style.display = 'block';
        videoEl.poster = item.poster || 'Images/Raksus/Planos/PortadaPlanos2.webp';
        videoEl.src = item.src;
        videoEl.load();

        requestAnimationFrame(() => {
          videoEl.style.transition = 'opacity 0.2s ease-out';
          videoEl.style.opacity = '1';
        });
      } else {
        if (videoEl) videoEl.style.display = 'none';
        enlargedImg.style.display = 'block';
        enlargedImg.src = item.src;

        requestAnimationFrame(() => {
          enlargedImg.style.transition = 'opacity 0.2s ease-out';
          enlargedImg.style.opacity = '1';
        });
      }
    }, 150);
  }
}

/* Video modal */

function pauseCarouselVideo() {
  const videoEl = document.getElementById('carousel-enlarged-video');
  if (videoEl) {
    videoEl.pause();
  }
}

function getOrCreateCarouselVideo(imgEl) {
  let videoEl = document.getElementById('carousel-enlarged-video');
  if (!videoEl && imgEl && imgEl.parentNode) {
    videoEl = document.createElement('video');
    videoEl.id = 'carousel-enlarged-video';
    videoEl.className = 'video_format';
    videoEl.controls = true;
    videoEl.preload = 'metadata';
    videoEl.style.width = '920px';
    videoEl.style.maxWidth = '100%';
    videoEl.style.marginLeft = '8px';
    videoEl.style.borderRadius = '8px';
    videoEl.style.display = 'none';
    imgEl.parentNode.insertBefore(videoEl, imgEl.nextSibling);
  }
  return videoEl;
}

function navigateCarousel(step, event) {
  if (event) event.stopPropagation(); 
  
  if (!currentGalleryKey) return; 

  const images = raksusGalleries[currentGalleryKey];
  carouselCurrentIndex += step;
  
  if (carouselCurrentIndex < 0) {
    carouselCurrentIndex = images.length - 1;
  } else if (carouselCurrentIndex >= images.length) {
    carouselCurrentIndex = 0;
  }
  
  updateCarouselImage();
}

function handleCarouselKeyPress(e) {
  if (e.key === 'ArrowLeft') navigateCarousel(-1);
  if (e.key === 'ArrowRight') navigateCarousel(1);
  if (e.key === 'Escape') closeCarouselModal();
}

/* Overlay for resume */
function openResumeModal() {
    const modal = document.getElementById('resume-modal');
    if (!modal) return;
    modal.style.display = "flex";
    modal.style.opacity = "0";
    modal.style.transition = "opacity 0.3s ease-out";
    requestAnimationFrame(() => {
        modal.style.opacity = "1";
    });
}
function closeResumeModal(event) {
    const modal = document.getElementById('resume-modal');
    if (!modal) return;
    modal.style.transition = "opacity 0.25s ease-in";
    modal.style.opacity = "0";
    setTimeout(() => {
        modal.style.display = "none";
    }, 300);
}

/* Preloader */
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  
  if (typeof playPreloaderSound === "function") {
        playPreloaderSound();
    }
  
  setTimeout(() => {
    loader.classList.add('fade-out');
    
    setTimeout(() => {
      loader.remove();
    }, 1700);
    
  }, 2200); 
});