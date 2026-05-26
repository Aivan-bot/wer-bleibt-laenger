/**
 * Wer bleibt laenger?
 * Zwei Spieler drücken одновременно uf EREM Handy.
 * Wer als es loslaet, verliert die Runde!
 */
(function() {
    'use strict';

    // === SPIELZUSTAND ===
    var state = {
        phase: 'idle',       // idle | countdown | playing | gameover
        score1: 0,
        score2: 0,
        round: 1,
        maxRounds: 5,
        p1Pressed: false,
        p2Pressed: false,
        p1StartTime: null,
        p2StartTime: null,
        gameTimer: null
    };

    // === DOM-Elemente ===
    var el = {
        zone1: document.getElementById('zone1'),
        zone2: document.getElementById('zone2'),
        counter1: document.getElementById('counter1'),
        counter2: document.getElementById('counter2'),
        score1: document.getElementById('score1'),
        score2: document.getElementById('score2'),
        roundInfo: document.getElementById('roundInfo'),
        btnStart: document.getElementById('btnStart'),
        btnNext: document.getElementById('btnNext'),
        winnerDisplay: document.getElementById('winnerDisplay'),
        winnerIcon: document.getElementById('winnerIcon'),
        winnerText: document.getElementById('winnerText'),
        countdownOverlay: null
    };

    // Countdown-Overlay erstelle
    function createCountdownOverlay() {
        el.countdownOverlay = document.createElement('div');
        el.countdownOverlay.className = 'countdown-overlay';
        
        var countNum = document.createElement('div');
        countNum.className = 'countdown-number';
        el.countdownOverlay.appendChild(countNum);
        el.countdownOverlay._countNum = countNum;
        
        document.body.appendChild(el.countdownOverlay);
    }

    // Zeoite formatiere
    function formatTime(ms) {
        return (ms / 1000).toFixed(1) + 's';
    }

    // Counter aktualisiere
    function updateCounters() {
        var now = Date.now();
        if (state.p1Pressed && state.p1StartTime) {
            el.counter1.textContent = formatTime(now - state.p1StartTime);
        }
        if (state.p2Pressed && state.p2StartTime) {
            el.counter2.textContent = formatTime(now - state.p2StartTime);
        }
    }

    // Game-Timer Start
    function startGameLoop() {
        function tick() {
            updateCounters();
            state.gameTimer = requestAnimationFrame(tick);
        }
        state.gameTimer = requestAnimationFrame(tick);
    }

    // Countdown: 3, 2, 1, LOS!
    function startCountdown(callback) {
        state.phase = 'countdown';
        el.btnStart.style.display = 'none';
        el.winnerDisplay.style.display = 'none';

        if (!el.countdownOverlay) {
            createCountdownOverlay();
        }
        
        var countNum = el.countdownOverlay._countNum;
        el.countdownOverlay.style.display = 'flex';
        countNum.style.color = '#fff';

        var count = 3;

        function tick() {
            if (count > 0) {
                countNum.textContent = count;
                countNum.style.animation = 'none';
                void countNum.offsetWidth;
                countNum.style.animation = 'countPulse 0.8s ease-out';
                
                if (navigator.vibrate) {
                    navigator.vibrate(50);
                }
                count--;
                setTimeout(tick, 1000);
            } else {
                countNum.textContent = 'LOS!';
                countNum.style.color = '#4CAF50';
                countNum.style.animation = 'none';
                void countNum.offsetWidth;
                countNum.style.animation = 'countPulse 0.8s ease-out';
                if (navigator.vibrate) {
                    navigator.vibrate([50, 50, 50]);
                }
                setTimeout(function() {
                    if (el.countdownOverlay && el.countdownOverlay.parentNode) {
                        el.countdownOverlay.style.display = 'none';
                    }
                    callback();
                }, 800);
            }
        }

        tick();
    }

    // Spiel starte
    function startGame() {
        state.phase = 'playing';
        state.p1Pressed = false;
        state.p2Pressed = false;
        state.p1StartTime = null;
        state.p2StartTime = null;

        el.zone1.classList.remove('pressed');
        el.zone2.classList.remove('pressed');
        el.counter1.textContent = '0.0s';
        el.counter2.textContent = '0.0s';
        el.roundInfo.textContent = 'Spiel ' + state.round + ' von ' + state.maxRounds;

        startCountdown(function() {
            state.phase = 'playing';
            startGameLoop();
        });
    }

    // Drueck verarbeite
    function handlePress(player) {
        if (state.phase !== 'playing') return;

        if (player === 1) {
            if (state.p1Pressed) return;
            state.p1Pressed = true;
            state.p1StartTime = Date.now();
            el.zone1.classList.add('pressed');
        } else {
            if (state.p2Pressed) return;
            state.p2Pressed = true;
            state.p2StartTime = Date.now();
            el.zone2.classList.add('pressed');
        }

        if (navigator.vibrate) {
            navigator.vibrate(10);
        }
    }

    // Loslass verarbeite
    function handleRelease(player) {
        if (state.phase !== 'playing') return;

        if (player === 1) {
            state.p1Pressed = false;
            el.zone1.classList.remove('pressed');
        } else {
            state.p2Pressed = false;
            el.zone2.classList.remove('pressed');
        }

        // Wer als es loslaet, verliert -> de andere gewinnt!
        endGame(player === 1 ? 2 : 1);
    }

    // Spiel beende
    function endGame(winner) {
        cancelAnimationFrame(state.gameTimer);
        state.phase = 'gameover';

        // Score aktualisier
        if (winner === 1) {
            state.score1++;
        } else {
            state.score2++;
        }
        el.score1.textContent = state.score1;
        el.score2.textContent = state.score2;

        // Flash-Effekt
        var flash = document.createElement('div');
        flash.className = 'game-over-flash p' + winner + '-wins';
        document.body.appendChild(flash);
        setTimeout(function() { flash.remove(); }, 1200);

        // Gewinner aazeige
        el.winnerIcon.textContent = winner === 1 ? '🔵' : '🔴';
        el.winnerText.textContent = 'Spieler ' + winner + ' gewinnt!';
        el.winnerText.style.color = winner === 1 ? 'var(--p1-light)' : 'var(--p2-light)';
        el.winnerDisplay.style.display = 'flex';

        // Vibration
        if (navigator.vibrate) {
            navigator.vibrate([100, 50, 100, 50, 200]);
        }
    }

    // Touch-Events
    function setupTouchZones(zone, player) {
        zone.addEventListener('touchstart', function(e) {
            e.preventDefault();
            handlePress(player);
        }, { passive: false });

        zone.addEventListener('touchend', function(e) {
            e.preventDefault();
            handleRelease(player);
        }, { passive: false });

        zone.addEventListener('touchcancel', function(e) {
            e.preventDefault();
            handleRelease(player);
        }, { passive: false });
    }

    // Mouse-Events (Desktop-Test)
    function setupMouseZones(zone, player) {
        zone.addEventListener('mousedown', function() { handlePress(player); });
        zone.addEventListener('mouseup', function() { handleRelease(player); });
        zone.addEventListener('mouseleave', function() { handleRelease(player); });
    }

    // Buttons
    function setupButtons() {
        el.btnStart.addEventListener('click', startGame);

        el.btnNext.addEventListener('click', function() {
            if (state.score1 + state.score2 >= state.maxRounds) {
                // Gesamt-Ergebnis
                var winner;
                if (state.score1 > state.score2) {
                    winner = 'Spieler 1';
                } else if (state.score2 > state.score1) {
                    winner = 'Spieler 2';
                } else {
                    winner = 'Unentschieden!';
                }
                el.winnerText.textContent = 'Gesamtsieger: ' + winner;
                if (winner === 'Unentschieden!') {
                    el.winnerText.style.color = '#FFD700';
                    el.winnerIcon.textContent = '🤝';
                } else {
                    el.winnerText.style.color = winner === 'Spieler 1' ? 'var(--p1-light)' : 'var(--p2-light)';
                    el.winnerIcon.textContent = winner === 'Spieler 1' ? '🔵' : '🔴';
                }
                // Zuruets
                state.round = 1;
                state.score1 = 0;
                state.score2 = 0;
                el.score1.textContent = '0';
                el.score2.textContent = '0';
                return;
            }
            state.round++;
            el.winnerDisplay.style.display = 'none';
            el.btnStart.style.display = 'flex';
            state.phase = 'idle';
        });
    }

    // Init
    function init() {
        setupTouchZones(el.zone1, 1);
        setupTouchZones(el.zone2, 2);
        setupMouseZones(el.zone1, 1);
        setupMouseZones(el.zone2, 2);
        setupButtons();
        el.roundInfo.textContent = 'Spiel ' + state.round + ' von ' + state.maxRounds;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
