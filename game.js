// =============================================
// ACADEMIA ASTROFÍSICA 6 - SISTEMA DE JUEGO
// =============================================

// Estado global del juego
const gameState = {
    playerName: "Cadete",
    level: 1,
    xp: 0,
    completedMissions: 0,
    totalMissions: 4,
    soundEnabled: true,
    currentMission: null,
    achievements: [],
    missionProgress: {},
    lastSave: null
};

// Definición de misiones
const missions = [
    {
        id: 1,
        title: "MISIÓN 1: INERCIA Y PRIMERA LEY",
        description: "Explora el concepto de inercia y cómo los objetos mantienen su estado de movimiento.",
        objectives: [
            "Observar el simulador PhET",
            "Identificar ejemplos de inercia",
            "Responder cuestionario"
        ],
        xpReward: 50,
        unlocked: true,
        completed: false,
        type: "simulator",
        simulator: "phet",
        simulatorUrl: "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_es.html",
        narrative: "La Primera Ley de Newton establece que un objeto en reposo permanecerá en reposo, y un objeto en movimiento continuará moviéndose a velocidad constante, a menos que actúe una fuerza neta sobre él. En esta misión, observarás este fenómeno en acción."
    },
    {
        id: 2,
        title: "MISIÓN 2: F=MA Y SEGUNDA LEY",
        description: "Investiga la relación entre fuerza, masa y aceleración.",
        objectives: [
            "Manipular variables en PhET",
            "Registrar observaciones",
            "Completar análisis"
        ],
        xpReward: 75,
        unlocked: false,
        completed: false,
        type: "simulator",
        simulator: "phet",
        simulatorUrl: "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_es.html",
        narrative: "La Segunda Ley de Newton cuantifica cómo la fuerza afecta el movimiento: F = m·a. A mayor fuerza, mayor aceleración; a mayor masa, menor aceleración para la misma fuerza. Experimenta con estas relaciones."
    },
    {
        id: 3,
        title: "MISIÓN 3: ACCIÓN-REACCIÓN",
        description: "Comprende la Tercera Ley a través de interacciones entre objetos.",
        objectives: [
            "Crear escenario en Algodoo",
            "Analizar pares de fuerzas",
            "Documentar hallazgos"
        ],
        xpReward: 100,
        unlocked: false,
        completed: false,
        type: "simulator",
        simulator: "algodoo",
        simulatorUrl: "https://www.algodoo.com/",
        narrative: "Para cada acción hay una reacción igual y opuesta. Cuando empujas algo, ese algo te empuja a ti con igual fuerza. Observa estos pares de fuerzas en diferentes situaciones."
    },
    {
        id: 4,
        title: "MISIÓN FINAL: GRAVEDAD Y ÓRBITAS",
        description: "Aplica las tres leyes al movimiento planetario en Universe Sandbox.",
        objectives: [
            "Simular sistema solar",
            "Modificar variables orbitales",
            "Presentar informe final"
        ],
        xpReward: 150,
        unlocked: false,
        completed: false,
        type: "simulator",
        simulator: "universe",
        simulatorUrl: "https://universesandbox.com/",
        narrative: "Las Leyes de Newton explican por qué los planetas orbitan alrededor del sol. La gravedad proporciona la fuerza centrípeta necesaria. En esta misión final, serás el arquitecto de tu propio sistema solar."
    }
];

// Definición de logros
const achievements = [
    {
        id: 1,
        title: "Cadete Novato",
        description: "Completa tu primera misión",
        icon: "fas fa-user-graduate",
        unlocked: false,
        xpRequired: 50
    },
    {
        id: 2,
        title: "Físico en Formación",
        description: "Completa 2 misiones",
        icon: "fas fa-atom",
        unlocked: false,
        xpRequired: 125
    },
    {
        id: 3,
        title: "Maestro Newtoniano",
        description: "Completa todas las misiones",
        icon: "fas fa-crown",
        unlocked: false,
        xpRequired: 275
    },
    {
        id: 4,
        title: "Simulador Experto",
        description: "Usa los tres simuladores",
        icon: "fas fa-flask",
        unlocked: false,
        xpRequired: 200
    },
    {
        id: 5,
        title: "Comandante Astrofísico",
        description: "Alcanza nivel 5",
        icon: "fas fa-rocket",
        unlocked: false,
        xpRequired: 500
    }
];

// Elementos de audio
const sounds = {
    click: document.getElementById('sound-click'),
    success: document.getElementById('sound-success'),
    complete: document.getElementById('sound-complete')
};

// =============================================
// FUNCIONES PRINCIPALES
// =============================================

// Inicialización del juego
function initGame() {
    console.log("Inicializando Academia Astrofísica 6...");
    
    // Cargar estado guardado
    loadGameState();
    
    // Configurar eventos
    setupEventListeners();
    
    // Renderizar interfaz
    renderMissions();
    renderAchievements();
    updateUI();
    
    // Ocultar pantalla de carga después de 2 segundos
    setTimeout(() => {
        document.getElementById('loading-screen').style.display = 'none';
        document.getElementById('main-container').style.display = 'flex';
        playSound('click');
        addNarrative("Sistema listo. Bienvenido a la Academia Astrofísica 6, cadete.");
    }, 2000);
}

// Configurar event listeners
function setupEventListeners() {
    // Toggle de sonido
    document.getElementById('sound-toggle').addEventListener('click', toggleSound);
    
    // Botones de misiones se configuran dinámicamente en renderMissions()
    
    // Guardar automáticamente cada 30 segundos
    setInterval(saveGame, 30000);
}

// Renderizar misiones en el grid
function renderMissions() {
    const container = document.getElementById('missions-container');
    container.innerHTML = '';
    
    missions.forEach(mission => {
        const missionCard = document.createElement('div');
        missionCard.className = `mission-card ${mission.unlocked ? '' : 'locked'}`;
        missionCard.innerHTML = `
            <div class="mission-icon">
                <i class="fas fa-${getMissionIcon(mission.id)}"></i>
            </div>
            <div class="mission-number">${mission.id}</div>
            <h3>${mission.title}</h3>
            <p>${mission.description}</p>
            <div class="mission-status ${getMissionStatusClass(mission)}">
                ${getMissionStatusText(mission)}
            </div>
        `;
        
        if (mission.unlocked && !mission.completed) {
            missionCard.addEventListener('click', () => startMission(mission.id));
            missionCard.style.cursor = 'pointer';
        }
        
        container.appendChild(missionCard);
    });
}

// Renderizar logros
function renderAchievements() {
    const container = document.getElementById('achievements-list');
    container.innerHTML = '';
    
    achievements.forEach(achievement => {
        const achievementEl = document.createElement('div');
        achievementEl.className = `achievement ${achievement.unlocked ? 'unlocked' : 'locked'}`;
        achievementEl.innerHTML = `
            <div class="achievement-icon">
                <i class="${achievement.icon}"></i>
            </div>
            <div class="achievement-info">
                <h4>${achievement.title}</h4>
                <p>${achievement.description}</p>
            </div>
        `;
        container.appendChild(achievementEl);
    });
}

// Actualizar interfaz de usuario
function updateUI() {
    // Actualizar información del jugador
    document.getElementById('player-name').textContent = gameState.playerName;
    document.getElementById('player-level').textContent = `Nivel: ${gameState.level}`;
    document.getElementById('xp-count').textContent = gameState.xp;
    
    // Actualizar barra de progreso
    const progressPercent = (gameState.completedMissions / gameState.totalMissions) * 100;
    document.getElementById('global-progress-fill').style.width = `${progressPercent}%`;
    document.getElementById('progress-percent').textContent = `${Math.round(progressPercent)}%`;
    
    // Actualizar nivel basado en XP
    updateLevel();
    
    // Actualizar logros
    updateAchievements();
    
    // Actualizar estado de misiones
    updateMissionStatus();
    
    // Actualizar última vez guardado
    if (gameState.lastSave) {
        const now = new Date();
        const diff = Math.floor((now - gameState.lastSave) / 1000);
        if (diff < 60) {
            console.log(`Guardado hace ${diff} segundos`);
        }
    }
}

// Actualizar nivel del jugador
function updateLevel() {
    const oldLevel = gameState.level;
    gameState.level = Math.floor(gameState.xp / 100) + 1;
    
    if (gameState.level > oldLevel) {
        addNarrative(`¡Felicidades! Has subido al nivel ${gameState.level}.`);
        playSound('complete');
    }
}

// Actualizar logros desbloqueados
function updateAchievements() {
    achievements.forEach(achievement => {
        if (!achievement.unlocked && gameState.xp >= achievement.xpRequired) {
            achievement.unlocked = true;
            addNarrative(`¡Logro desbloqueado: ${achievement.title}!`);
            playSound('success');
        }
    });
    renderAchievements();
}

// Actualizar estado de misiones
function updateMissionStatus() {
    missions.forEach((mission, index) => {
        if (index > 0) {
            mission.unlocked = missions[index - 1].completed;
        }
    });
    renderMissions();
}

// Iniciar una misión
function startMission(missionId) {
    playSound('click');
    
    const mission = missions.find(m => m.id === missionId);
    if (!mission || !mission.unlocked) return;
    
    gameState.currentMission = missionId;
    
    // Actualizar narrativa
    addNarrative(mission.narrative);
    document.getElementById('mission-description').textContent = mission.description;
    
    // Mostrar objetivos
    const objectivesContainer = document.getElementById('mission-objectives');
    objectivesContainer.innerHTML = '';
    
    mission.objectives.forEach((objective, index) => {
        const objectiveEl = document.createElement('div');
        objectiveEl.className = 'objective';
        objectiveEl.innerHTML = `
            <i class="fas fa-circle" style="font-size: 0.5rem;"></i>
            <span>${objective}</span>
        `;
        objectivesContainer.appendChild(objectiveEl);
    });
    
    // Abrir simulador si es necesario
    if (mission.type === 'simulator') {
        openSimulator(mission.simulator, mission.simulatorUrl, mission.title);
    }
}

// Abrir simulador
function openSimulator(simulatorType, url, title) {
    const modal = document.getElementById('simulator-modal');
    const frame = document.getElementById('simulator-frame');
    const titleEl = document.getElementById('simulator-title');
    
    titleEl.textContent = title;
    
    // Configurar iframe según el simulador
    if (simulatorType === 'phet') {
        frame.innerHTML = `<iframe src="${url}" width="100%" height="500px" allowfullscreen></iframe>`;
    } else if (simulatorType === 'universe') {
        frame.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <i class="fas fa-external-link-alt" style="font-size: 3rem; color: var(--accent); margin-bottom: 1rem;"></i>
                <h3 style="color: var(--text-light); margin-bottom: 1rem;">Universe Sandbox</h3>
                <p style="color: var(--text-dim); margin-bottom: 1.5rem;">
                    Universe Sandbox requiere una instalación o acceso externo.
                    <br>Por favor, visita: <a href="${url}" target="_blank" style="color: var(--accent);">${url}</a>
                </p>
                <button class="btn" onclick="completeSimulatorActivity()">
                    <i class="fas fa-check"></i> He completado la actividad
                </button>
            </div>
        `;
    } else if (simulatorType === 'algodoo') {
        frame.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <i class="fas fa-shapes" style="font-size: 3rem; color: var(--accent); margin-bottom: 1rem;"></i>
                <h3 style="color: var(--text-light); margin-bottom: 1rem;">Algodoo Physics</h3>
                <p style="color: var(--text-dim); margin-bottom: 1.5rem;">
                    Algodoo está disponible como aplicación descargable o en línea.
                    <br>Accede a: <a href="${url}" target="_blank" style="color: var(--accent);">${url}</a>
                </p>
                <div style="background: rgba(255,255,255,0.1); padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem; text-align: left;">
                    <h4 style="color: var(--accent); margin-bottom: 0.5rem;">Actividad sugerida:</h4>
                    <p style="color: var(--text-dim); font-size: 0.9rem;">
                        1. Crea dos objetos de diferentes masas<br>
                        2. Aplica fuerzas iguales a ambos<br>
                        3. Observa la diferencia en aceleración<br>
                        4. Registra tus observaciones
                    </p>
                </div>
                <button class="btn" onclick="completeSimulatorActivity()">
                    <i class="fas fa-check"></i> He completado la actividad
                </button>
            </div>
        `;
    }
    
    modal.style.display = 'flex';
}

// Completar actividad del simulador
function completeSimulatorActivity() {
    const mission = missions.find(m => m.id === gameState.currentMission);
    if (!mission) return;
    
    // Mostrar formulario de preguntas
    const questions = getMissionQuestions(mission.id);
    const frame = document.getElementById('simulator-frame');
    
    frame.innerHTML = `
        <div style="padding: 1rem;">
            <h3 style="color: var(--accent); margin-bottom: 1.5rem;">Cuestionario de la Misión</h3>
            <div id="questions-container">
                ${questions.map((q, i) => `
                    <div class="question" style="margin-bottom: 1.5rem; padding: 1rem; background: rgba(255,255,255,0.05); border-radius: 8px;">
                        <p style="color: var(--text-light); margin-bottom: 0.8rem; font-weight: 600;">${i+1}. ${q.question}</p>
                        ${q.options.map((opt, j) => `
                            <label style="display: block; margin-bottom: 0.5rem; padding: 0.5rem; background: rgba(255,255,255,0.03); border-radius: 5px; cursor: pointer;">
                                <input type="radio" name="q${i}" value="${j}" style="margin-right: 0.5rem;">
                                <span style="color: var(--text-dim);">${opt}</span>
                            </label>
                        `).join('')}
                    </div>
                `).join('')}
            </div>
            <button class="btn" onclick="submitMissionAnswers(${mission.id})" style="width: 100%; margin-top: 1rem;">
                <i class="fas fa-paper-plane"></i> Enviar Respuestas
            </button>
        </div>
    `;
}

// Obtener preguntas para cada misión
function getMissionQuestions(missionId) {
    const questions = {
        1: [
            {
                question: "Según la Primera Ley de Newton, ¿qué le pasa a un objeto en movimiento si no actúan fuerzas sobre él?",
                options: [
                    "Se detiene gradualmente",
                    "Mantiene su velocidad constante",
                    "Acelera indefinidamente",
                    "Cambia de dirección aleatoriamente"
                ],
                correct: 1
            },
            {
                question: "La inercia es la tendencia de un objeto a:",
                options: [
                    "Resistir cambios en su estado de movimiento",
                    "Moverse más rápido con el tiempo",
                    "Atraer otros objetos hacia sí",
                    "Flotar en el aire"
                ],
                correct: 0
            }
        ],
        2: [
            {
                question: "En la fórmula F = m·a, ¿qué representa 'a'?",
                options: [
                    "Altura",
                    "Área",
                    "Aceleración",
                    "Amplitud"
                ],
                correct: 2
            },
            {
                question: "Si duplicas la fuerza aplicada a un objeto, ¿qué pasa con su aceleración (manteniendo la masa constante)?",
                options: [
                    "Se reduce a la mitad",
                    "Se duplica",
                    "Permanece igual",
                    "Se cuadruplica"
                ],
                correct: 1
            }
        ],
        3: [
            {
                question: "La Tercera Ley de Newton establece que:",
                options: [
                    "F = m·a",
                    "Todo objeto persiste en su estado de reposo o movimiento",
                    "Por cada acción hay una reacción igual y opuesta",
                    "La gravedad es proporcional a la masa"
                ],
                correct: 2
            }
        ],
        4: [
            {
                question: "La fuerza que mantiene a los planetas en órbita es:",
                options: [
                    "Fuerza magnética",
                    "Gravedad",
                    "Fricción",
                    "Fuerza nuclear"
                ],
                correct: 1
            },
            {
                question: "¿Qué ley de Newton explica principalmente el movimiento orbital?",
                options: [
                    "Primera Ley (Inercia)",
                    "Segunda Ley (F=ma)",
                    "Tercera Ley (Acción-Reacción)",
                    "Todas las anteriores"
                ],
                correct: 3
            }
        ]
    };
    
    return questions[missionId] || [];
}

// Enviar respuestas de misión
function submitMissionAnswers(missionId) {
    const mission = missions.find(m => m.id === missionId);
    const questions = getMissionQuestions(missionId);
    let correctAnswers = 0;
    
    // Evaluar respuestas
    questions.forEach((q, i) => {
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        if (selected && parseInt(selected.value) === q.correct) {
            correctAnswers++;
        }
    });
    
    const score = Math.round((correctAnswers / questions.length) * 100);
    
    // Mostrar resultados
    const frame = document.getElementById('simulator-frame');
    frame.innerHTML = `
        <div style="text-align: center; padding: 2rem;">
            <div style="width: 100px; height: 100px; background: linear-gradient(135deg, var(--accent), var(--accent-light)); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; font-size: 2rem; color: var(--primary);">
                ${score}%
            </div>
            <h3 style="color: ${score >= 70 ? 'var(--success)' : 'var(--danger)'}; margin-bottom: 1rem;">
                ${score >= 70 ? '¡Misión Exitosa!' : 'Misión Necesita Mejoras'}
            </h3>
            <p style="color: var(--text-dim); margin-bottom: 1.5rem;">
                Respondiste correctamente ${correctAnswers} de ${questions.length} preguntas.
                ${score >= 70 ? '¡Has demostrado comprensión de los conceptos!' : 'Revisa los conceptos e inténtalo nuevamente.'}
            </p>
            ${score >= 70 ? `
                <div style="background: rgba(46, 213, 115, 0.1); padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem;">
                    <p style="color: var(--success); margin-bottom: 0.5rem;">
                        <i class="fas fa-trophy"></i> ¡Ganaste ${mission.xpReward} XP!
                    </p>
                </div>
                <button class="btn" onclick="completeMission(${missionId}, ${score})" style="width: 100%;">
                    <i class="fas fa-check-double"></i> Completar Misión
                </button>
            ` : `
                <button class="btn-secondary" onclick="completeSimulatorActivity()" style="width: 100%; margin-bottom: 0.5rem;">
                    <i class="fas fa-redo"></i> Reintentar Cuestionario
                </button>
                <button class="btn" onclick="closeModal()" style="width: 100%;">
                    <i class="fas fa-times"></i> Salir
                </button>
            `}
        </div>
    `;
}

// Completar misión
function completeMission(missionId, score) {
    const mission = missions.find(m => m.id === missionId);
    if (!mission || mission.completed) return;
    
    // Marcar misión como completada
    mission.completed = true;
    gameState.completedMissions++;
    
    // Asignar XP (ajustado por puntuación)
    const xpEarned = Math.round(mission.xpReward * (score / 100));
    gameState.xp += xpEarned;
    
    // Actualizar estado del juego
    updateUI();
    
    // Cerrar modal
    closeModal();
    
    // Mostrar notificación
    addNarrative(`¡Misión ${missionId} completada! Ganaste ${xpEarned} XP.`);
    playSound('complete');
    
    // Si hay siguiente misión, desbloquearla
    const nextMission = missions.find(m => m.id === missionId + 1);
    if (nextMission) {
        setTimeout(() => {
            addNarrative(`¡Misión ${nextMission.id} desbloqueada! Prepárate para el siguiente desafío.`);
        }, 1500);
    }
    
    // Guardar progreso
    saveGame();
}

// Funciones de utilidad
function getMissionIcon(missionId) {
    const icons = ['compass', 'calculator', 'exchange-alt', 'globe-americas'];
    return icons[missionId - 1] || 'flag';
}

function getMissionStatusClass(mission) {
    if (mission.completed) return 'status-completed';
    if (mission.unlocked) return 'status-available';
    return 'status-locked';
}

function getMissionStatusText(mission) {
    if (mission.completed) return 'COMPLETADA';
    if (mission.unlocked) return 'DISPONIBLE';
    return 'BLOQUEADA';
}

function addNarrative(text) {
    const narrativeEl = document.getElementById('narrative-text');
    const entry = document.createElement('p');
    entry.innerHTML = `> ${text}`;
    entry.style.color = 'var(--text-dim)';
    entry.style.marginBottom = '0.5rem';
    entry.style.fontSize = '0.9rem';
    narrativeEl.appendChild(entry);
    narrativeEl.scrollTop = narrativeEl.scrollHeight;
}

function playSound(soundName) {
    if (gameState.soundEnabled && sounds[soundName]) {
        sounds[soundName].currentTime = 0;
        sounds[soundName].play().catch(e => console.log("Audio no disponible:", e));
    }
}

function toggleSound() {
    gameState.soundEnabled = !gameState.soundEnabled;
    const btn = document.getElementById('sound-toggle');
    btn.innerHTML = gameState.soundEnabled ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
    playSound('click');
}

// Gestión del guardado de progreso
function saveGame() {
    const saveData = {
        playerName: gameState.playerName,
        level: gameState.level,
        xp: gameState.xp,
        completedMissions: gameState.completedMissions,
        missions: missions.map(m => ({ id: m.id, completed: m.completed })),
        achievements: achievements.map(a => ({ id: a.id, unlocked: a.unlocked })),
        lastSave: new Date()
    };
    
    localStorage.setItem('academiaAstrofisicaSave', JSON.stringify(saveData));
    gameState.lastSave = new Date();
    
    console.log('Progreso guardado');
}

function loadGameState() {
    const saved = localStorage.getItem('academiaAstrofisicaSave');
    if (saved) {
        try {
            const saveData = JSON.parse(saved);
            
            gameState.playerName = saveData.playerName || gameState.playerName;
            gameState.level = saveData.level || gameState.level;
            gameState.xp = saveData.xp || gameState.xp;
            gameState.completedMissions = saveData.completedMissions || gameState.completedMissions;
            
            // Restaurar estado de misiones
            if (saveData.missions) {
                saveData.missions.forEach(savedMission => {
                    const mission = missions.find(m => m.id === savedMission.id);
                    if (mission) {
                        mission.completed = savedMission.completed || false;
                        if (mission.completed) {
                            mission.unlocked = true;
                        }
                    }
                });
            }
            
            // Restaurar logros
            if (saveData.achievements) {
                saveData.achievements.forEach(savedAchievement => {
                    const achievement = achievements.find(a => a.id === savedAchievement.id);
                    if (achievement) {
                        achievement.unlocked = savedAchievement.unlocked || false;
                    }
                });
            }
            
            gameState.lastSave = saveData.lastSave ? new Date(saveData.lastSave) : null;
            
            console.log('Progreso cargado');
            
        } catch (e) {
            console.error('Error cargando progreso:', e);
        }
    }
}

function resetProgress() {
    if (confirm('¿Estás seguro de querer reiniciar todo tu progreso? Esto no se puede deshacer.')) {
        localStorage.removeItem('academiaAstrofisicaSave');
        
        // Restablecer estado
        gameState.playerName = "Cadete";
        gameState.level = 1;
        gameState.xp = 0;
        gameState.completedMissions = 0;
        gameState.currentMission = null;
        
        // Restablecer misiones
        missions.forEach((mission, index) => {
            mission.completed = false;
            mission.unlocked = index === 0;
        });
        
        // Restablecer logros
        achievements.forEach(achievement => {
            achievement.unlocked = false;
        });
        
        updateUI();
        addNarrative("Progreso reiniciado. Comienza tu entrenamiento nuevamente.");
        playSound('click');
    }
}

function exportProgress() {
    const saveData = {
        playerName: gameState.playerName,
        level: gameState.level,
        xp: gameState.xp,
        completedMissions: gameState.completedMissions,
        totalMissions: gameState.totalMissions,
        progressPercent: Math.round((gameState.completedMissions / gameState.totalMissions) * 100),
        lastSave: gameState.lastSave
    };
    
    const dataStr = JSON.stringify(saveData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `academia_astrofisica_progreso_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    addNarrative("Progreso exportado. Guarda este archivo para restaurar tu avance en el futuro.");
}

// Funciones de modales
function closeModal() {
    document.getElementById('simulator-modal').style.display = 'none';
}

function closeMinigame() {
    document.getElementById('minigame-modal').style.display = 'none';
}

function closeHelp() {
    document.getElementById('help-modal').style.display = 'none';
}

function toggleHelp() {
    document.getElementById('help-modal').style.display = 'flex';
    playSound('click');
}

// =============================================
// INICIALIZACIÓN
// =============================================

// Iniciar cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', initGame);

// También iniciar si ya está cargado
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(initGame, 1);
}