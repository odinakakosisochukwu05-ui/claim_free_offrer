/*
 * SURVIVOR RUSH — POLISH & FEATURE PACK
 * Adds procedural character art, boss arrival sequences, extra weaponry,
 * achievements, daily challenges, endless survival, richer sound cues,
 * and performance-aware limits without replacing the original game loop.
 */
(() => {
    'use strict';

    const mobileDevice = matchMedia('(pointer: coarse)').matches || innerWidth < 700;
    const MAX_ENEMIES = mobileDevice ? 115 : 190;
    const MAX_PARTICLES = mobileDevice ? 150 : 260;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motionScale = reducedMotion ? 0.35 : 1;

    window.MAX_ENEMIES = MAX_ENEMIES;
    window.MAX_PARTICLES = MAX_PARTICLES;

    WP.arc = ['Chain Lightning', 'Lightning jumps between nearby enemies'];

    S.achievements = S.achievements || {};
    S.totalKills = Number(S.totalKills || 0);
    S.bossKills = Number(S.bossKills || 0);
    S.dailyClaimed = S.dailyClaimed || '';
    S.bestEndless = Number(S.bestEndless || 0);
    S.set = Object.assign({
        music: 1,
        vol: 0.5,
        sfx: 1,
        shake: 1,
        vib: 1,
        sens: 1
    }, S.set || {});

    let bossIntro = 0;
    let bossIntroName = '';
    let endlessMode = false;
    let endlessRound = 1;
    let dailyMode = false;
    let dailyDate = '';
    let arcCooldown = 0;
    let pendingEndlessBoss = false;
    let lightningFx = [];
    let floatingLabels = [];
    let lastDamageFlash = 0;

    const baseHome = home;
    const baseMenu = menu;
    const baseGo = go;
    const baseFin = fin;
    const baseDraw = draw;
    const baseUpd = upd;
    const baseSpawnBoss = spawnBoss;
    const baseDie = die;
    const baseHurt = hurt;
    const basePick = pick;

    function cue(kind) {
        if (!S.set.sfx) return;

        const patterns = {
            boss: [[92, .28, 'sawtooth'], [68, .42, 'triangle'], [440, .12, 'square']],
            level: [[520, .08, 'triangle'], [760, .1, 'triangle'], [1040, .18, 'sine']],
            evolve: [[330, .1, 'sawtooth'], [495, .12, 'triangle'], [660, .14, 'triangle'], [990, .25, 'sine']],
            achievement: [[660, .08, 'triangle'], [880, .1, 'triangle'], [1320, .2, 'sine']],
            lightning: [[240, .06, 'sawtooth'], [110, .12, 'square']]
        };

        (patterns[kind] || []).forEach((n, i) =>
            setTimeout(() => sfx(n[0], n[1], n[2]), i * 75)
        );
    }

    function notify(text, color = '#ffe28a') {
        floatingLabels.push({
            text,
            color,
            life: 2.8,
            max: 2.8
        });

        if (st === 'play') msg(text, color);
    }

    const ACHIEVEMENTS = [
        ['first_blood', 'First Blood', 'Defeat your first enemy.', 25],
        ['century', 'Crowd Control', 'Defeat 100 enemies.', 50],
        ['slayer', 'Horde Breaker', 'Defeat 500 enemies.', 100],
        ['first_boss', 'Boss Breaker', 'Defeat your first boss.', 75],
        ['boss_five', 'Boss Collector', 'Defeat five bosses.', 125],
        ['level_five', 'Getting Serious', 'Clear five different levels.', 75],
        ['all_levels', 'World Conqueror', 'Clear all 30 levels.', 500],
        ['streak_three', 'On a Roll', 'Reach a three-day login streak.', 75],
        ['storm', 'Storm Bringer', 'Upgrade Chain Lightning to level 5.', 100],
        ['endless_ten', 'Unbreakable', 'Survive ten endless boss rounds.', 200]
    ];

    function unlockAchievement(id) {
        if (S.achievements[id]) return;

        const item = ACHIEVEMENTS.find(a => a[0] === id);
        if (!item) return;

        S.achievements[id] = Date.now();
        S.coins += item[3];

        sv();
        cue('achievement');

        notify(
            '🏆 ACHIEVEMENT: ' + item[1] + '  +' + item[3] + ' coins',
            '#ffe28a'
        );
    }

    function checkAchievements() {
        if (S.totalKills >= 1) unlockAchievement('first_blood');
        if (S.totalKills >= 100) unlockAchievement('century');
        if (S.totalKills >= 500) unlockAchievement('slayer');
        if (S.bossKills >= 1) unlockAchievement('first_boss');
        if (S.bossKills >= 5) unlockAchievement('boss_five');

        if (Object.keys(S.clr || {}).length >= 5)
            unlockAchievement('level_five');

        if (Object.keys(S.clr || {}).length >= 30)
            unlockAchievement('all_levels');

        if ((S.streak || 0) >= 3)
            unlockAchievement('streak_three');

        if (P && P.w && P.w.arc >= 5)
            unlockAchievement('storm');

        if (endlessRound >= 10)
            unlockAchievement('endless_ten');
    }

    function achievements() {
        const unlocked = ACHIEVEMENTS.filter(
            a => S.achievements[a[0]]
        ).length;

        const cards = ACHIEVEMENTS.map(a => {
            const done = !!S.achievements[a[0]];

            return `
                <div class="achievement-card ${done ? 'unlocked' : ''}">
                    <div class="achievement-icon">
                        ${done ? '🏆' : '🔒'}
                    </div>

                    <div class="achievement-copy">
                        <b>${a[1]}</b>
                        <small>${a[2]}</small>
                    </div>

                    <span class="achievement-reward">
                        ${done ? 'CLAIMED' : '+' + a[3] + ' 🪙'}
                    </span>
                </div>
            `;
        }).join('');

        ui(`
            <div class="pnl feature-panel">
                <div class="eyebrow">YOUR LEGACY</div>
                <h1>Achievements</h1>

                <p>
                    ${unlocked} of ${ACHIEVEMENTS.length} unlocked
                    · Earn coins by mastering the game.
                </p>

                <div class="achievement-list">${cards}</div>

                <button onclick="home()">Back to home</button>
            </div>
        `);
    }

    window.achievements = achievements;

    function addHomeButtons() {
        const panel = document.querySelector('#ui .pnl');

        if (!panel || panel.querySelector('.new-feature-actions'))
            return;

        panel.insertAdjacentHTML('beforeend', `
            <div class="new-feature-actions">

                <button class="feature-button daily-button"
                    onclick="startDailyChallenge()">
                    <span>☀️</span>
                    <b>Daily Challenge</b>
                    <small>New challenge every day · 150 bonus coins</small>
                </button>

                <button class="feature-button endless-button"
                    onclick="startEndless()">
                    <span>♾️</span>
                    <b>Endless Survival</b>
                    <small>How many bosses can you defeat?</small>
                </button>

                <button class="feature-button achievement-button"
                    onclick="achievements()">
                    <span>🏆</span>
                    <b>Achievements</b>
                    <small>
                        ${Object.keys(S.achievements).length}/${ACHIEVEMENTS.length}
                        unlocked
                    </small>
                </button>

            </div>
        `);
    }

    home = function () {
        endlessMode = false;
        dailyMode = false;

        baseHome();
        addHomeButtons();
    };

    menu = function () {
        baseMenu();

        const panel = document.querySelector('#ui .pnl');

        if (panel && !panel.querySelector('.new-menu-actions')) {
            panel.insertAdjacentHTML('beforeend', `
                <div class="new-menu-actions">
                    <button onclick="achievements()">
                        🏆 Achievements
                    </button>

                    <button onclick="startEndless()">
                        ♾️ Endless Survival
                    </button>
                </div>
            `);
        }
    };

    function startDailyChallenge() {
        const today = new Date().toISOString().slice(0, 10);

        if (S.dailyClaimed === today) {
            ui(`
                <div class="pnl feature-panel">
                    <div class="eyebrow">DAILY CHALLENGE</div>
                    <h1>Challenge complete!</h1>

                    <p>
                        You have already claimed today's reward.
                        Come back tomorrow for a new challenge.
                    </p>

                    <button onclick="home()">Back</button>
                </div>
            `);

            return;
        }

        let seed = 0;

        for (const ch of today) {
            seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
        }

        const level = Math.min(
            Math.max(0, S.max - 1),
            seed % Math.max(1, Math.min(S.max, 30))
        );

        dailyMode = true;
        dailyDate = today;
        endlessMode = false;

        baseGo(level);

        DL += 0.45;

        msg(
            'DAILY CHALLENGE · BONUS REWARD: 150 COINS',
            '#ffe28a'
        );

        cue('level');
    }

    window.startDailyChallenge = startDailyChallenge;

    function startEndless() {
        endlessMode = true;
        dailyMode = false;
        endlessRound = 1;

        const level = Math.min(
            Math.max(0, S.max - 1),
            29
        );

        baseGo(level);

        DL += 0.35;
        P.hp = P.mhp;

        notify('♾️ ENDLESS SURVIVAL · ROUND 1', '#a8f5ff');

        cue('level');
    }

    window.startEndless = startEndless;

    go = function (level) {
        endlessMode = false;
        dailyMode = false;
        pendingEndlessBoss = false;

        lightningFx = [];
        floatingLabels = [];
        arcCooldown = 0;

        baseGo(level);
    };

    spawnBoss = function () {
        baseSpawnBoss();

        if (boss) {
            bossIntro = reducedMotion ? 1.1 : 3.2;
            bossIntroName = BN[L] || 'Unknown Entity';

            cue('boss');
        }
    };

    fin = function (win) {
        if (endlessMode && win) {
            endlessRound++;

            const heal = P.mhp * 0.12;

            P.hp = Math.min(P.mhp, P.hp + heal);

            E = [];
            EB = [];
            BP = [];
            HZ = [];

            boss = null;
            bt = 0;
            bn = 0;
            hn = 0;
            hc = 0;
            t = 0;
            sp = 0;

            P.inv = 1.4;

            pendingEndlessBoss = true;

            notify(
                `BOSS DEFEATED · ENDLESS ROUND ${endlessRound}`,
                '#ffe28a'
            );

            if (endlessRound % 3 === 0)
                S.coins += 20;

            checkAchievements();
            sv();

            return;
        }

        if (
            dailyMode &&
            win &&
            dailyDate &&
            S.dailyClaimed !== dailyDate
        ) {
            S.dailyClaimed = dailyDate;
            S.coins += 150;

            notify(
                'DAILY CHALLENGE COMPLETE · +150 BONUS COINS',
                '#ffe28a'
            );
        }

        const wasEndless = endlessMode;

        baseFin(win);

        if (wasEndless) {
            const panel = document.querySelector('#ui .pnl');

            if (panel) {
                panel.insertAdjacentHTML('afterbegin', `
                    <div class="eyebrow">ENDLESS SURVIVAL</div>

                    <p class="endless-result">
                        You defeated
                        <b>${endlessRound - 1}</b>
                        boss rounds.
                    </p>

                    <p>
                        Personal best:
                        <b>${Math.max(S.bestEndless, endlessRound - 1)}</b>
                    </p>
                `);
            }

            S.bestEndless = Math.max(
                S.bestEndless,
                endlessRound - 1
            );

            sv();
        }

        endlessMode = false;
        dailyMode = false;

        checkAchievements();
    };

    die = function (enemy) {
        S.totalKills++;

        if (enemy && enemy.ty === 9)
            S.bossKills++;

        checkAchievements();

        baseDie(enemy);
    };

    hurt = function (damage) {
        const before = P ? P.hp : 0;

        baseHurt(damage);

        if (P && P.hp < before)
            lastDamageFlash = 0.22;
    };

    pick = function (index) {
        basePick(index);

        if (P && P.w && P.w.arc >= 5)
            unlockAchievement('storm');

        if (P && P.w && P.w.arc === 5)
            cue('evolve');
    };

    // CHAIN LIGHTNING WEAPON

    upd = function (dt) {
        baseUpd(dt);

        if (pendingEndlessBoss && st === 'play' && endlessMode) {
            pendingEndlessBoss = false;
            spawnBoss();
        }

        if (st === 'play' && P && P.w && P.w.arc) {
            arcCooldown -= dt * (P.rt || 1);

            if (arcCooldown <= 0 && E.length) {
                const level = P.w.arc;

                const targets = E
                    .filter(e =>
                        e.hp > 0 &&
                        Math.hypot(e.x - P.x, e.y - P.y) < 480
                    )
                    .sort((a, b) =>
                        Math.hypot(a.x - P.x, a.y - P.y) -
                        Math.hypot(b.x - P.x, b.y - P.y)
                    )
                    .slice(0, 1 + Math.floor(level / 2));

                if (targets.length) {
                    arcCooldown = Math.max(
                        0.42,
                        1.65 - level * 0.19
                    );

                    let from = {
                        x: P.x,
                        y: P.y
                    };

                    for (const target of targets) {
                        target.hp -= (12 + level * 8) * P.dm;
                        target.f = 0.16;
                        target.sl = Math.max(
                            target.sl || 0,
                            0.28
                        );

                        lightningFx.push({
                            x1: from.x,
                            y1: from.y,
                            x2: target.x,
                            y2: target.y,
                            life: 0.2,
                            max: 0.2
                        });

                        from = target;
                    }

                    cue('lightning');

                    for (let i = 0; i < 8; i++) {
                        PA.push({
                            x: from.x,
                            y: from.y,
                            vx: (Math.random() - .5) * 180,
                            vy: (Math.random() - .5) * 180,
                            l: .3,
                            c: '#a8f5ff'
                        });
                    }
                }
            }
        }

        lightningFx.forEach(x => x.life -= dt);

        lightningFx = lightningFx.filter(
            x => x.life > 0
        );

        floatingLabels.forEach(x => x.life -= dt);

        floatingLabels = floatingLabels.filter(
            x => x.life > 0
        );

        bossIntro = Math.max(0, bossIntro - dt);

        lastDamageFlash = Math.max(
            0,
            lastDamageFlash - dt
        );
    };

    // PROCEDURAL GRAPHICS

    function roundedRect(x, y, w, h, r) {
        cx.beginPath();
        cx.roundRect(x, y, w, h, r);
    }

    function glow(x, y, radius, color, alpha = 0.35) {
        const grad = cx.createRadialGradient(
            x, y, 0,
            x, y, radius
        );

        grad.addColorStop(0, color);
        grad.addColorStop(1, 'rgba(0,0,0,0)');

        cx.globalAlpha = alpha;
        cx.fillStyle = grad;

        cx.beginPath();
        cx.arc(x, y, radius, 0, Math.PI * 2);
        cx.fill();

        cx.globalAlpha = 1;
    }

    function drawEnvironment(ox, oy) {
        const cell = 260;

        const left = Math.floor(-ox / cell) - 2;
        const right = left + Math.ceil(W / Z / cell) + 4;

        const top = Math.floor(-oy / cell) - 2;
        const bottom = top + Math.ceil(H / Z / cell) + 4;

        cx.save();
        cx.globalAlpha = 0.25;

        for (let gx = left; gx <= right; gx++) {
            for (let gy = top; gy <= bottom; gy++) {
                let seed = Math.abs(
                    (gx * 73856093) ^
                    (gy * 19349663) ^
                    (L * 83492791)
                );

                const x = gx * cell + (seed % 170) + 35;
                const y = gy * cell + ((seed >>> 8) % 170) + 35;

                const kind = L % 5;

                if (kind === 0) {
                    cx.fillStyle = '#07150f';

                    roundedRect(
                        x - 5,
                        y - 5,
                        10,
                        38,
                        4
                    );

                    cx.fill();

                    glow(x, y - 10, 28, '#43ff9b', .12);

                    cx.fillStyle = '#174d37';

                    cx.beginPath();
                    cx.arc(x, y - 15, 20 + seed % 9, 0, 7);
                    cx.fill();

                    cx.fillStyle = '#3c9a68';

                    cx.beginPath();
                    cx.arc(x - 7, y - 22, 8, 0, 7);
                    cx.fill();

                } else if (kind === 1) {
                    cx.fillStyle = '#6259c9';

                    cx.beginPath();
                    cx.moveTo(x - 12, y + 18);
                    cx.lineTo(x - 5, y - 22 - seed % 14);
                    cx.lineTo(x + 4, y + 18);
                    cx.closePath();
                    cx.fill();

                    cx.fillStyle = '#a7efff';
                    cx.globalAlpha = .4;

                    cx.beginPath();
                    cx.moveTo(x - 5, y - 10);
                    cx.lineTo(x - 5, y + 12);
                    cx.lineTo(x + 1, y + 12);
                    cx.closePath();
                    cx.fill();

                    cx.globalAlpha = .25;

                } else if (kind === 2) {
                    cx.strokeStyle = '#ff6a27';
                    cx.lineWidth = 3;

                    cx.beginPath();
                    cx.moveTo(x - 22, y - 8);
                    cx.lineTo(x - 5, y + 2);
                    cx.lineTo(x + 4, y - 15);
                    cx.lineTo(x + 23, y + 12);
                    cx.stroke();

                    glow(x, y, 30, '#ff4d20', .13);

                } else if (kind === 3) {
                    cx.fillStyle = '#8adcf0';

                    cx.beginPath();
                    cx.moveTo(x - 20, y + 14);
                    cx.lineTo(x - 7, y - 18);
                    cx.lineTo(x + 4, y - 4);
                    cx.lineTo(x + 17, y - 22);
                    cx.lineTo(x + 23, y + 14);
                    cx.closePath();
                    cx.fill();

                    cx.fillStyle = '#e6fbff';
                    cx.fillRect(x - 6, y - 9, 3, 17);

                } else {
                    cx.strokeStyle = '#a84cff';
                    cx.lineWidth = 2;

                    cx.beginPath();
                    cx.arc(x, y, 18, 0, 7);
                    cx.stroke();

                    cx.beginPath();
                    cx.arc(x, y, 10, 0, 7);
                    cx.stroke();

                    glow(x, y, 28, '#a84cff', .12);
                }
            }
        }

        cx.restore();
    }

    function drawHeroSprite() {
        const c = CH[HI] ? CH[HI].c : '#35e0ff';

        const bob = Math.sin(t * 7) * 2.2 * motionScale;

        const x = P.x;
        const y = P.y + bob;

        glow(x, y, 52, c, .25);

        cx.fillStyle = '#0008';

        cx.beginPath();
        cx.ellipse(x, P.y + 17, 19, 7, 0, 0, 7);
        cx.fill();

        cx.fillStyle = '#18243f';

        cx.beginPath();
        cx.moveTo(x - 9, y + 3);
        cx.lineTo(x - 23, y + 22);
        cx.lineTo(x + 18, y + 18);
        cx.lineTo(x + 9, y + 2);
        cx.closePath();
        cx.fill();

        const body = cx.createRadialGradient(
            x - 6, y - 9, 2,
            x, y, 22
        );

        body.addColorStop(0, '#ffffff');
        body.addColorStop(.18, c);
        body.addColorStop(1, '#15203b');

        cx.fillStyle = body;

        cx.beginPath();
        cx.arc(x, y, 18, 0, 7);
        cx.fill();

        cx.strokeStyle = '#ffffff';
        cx.lineWidth = 2;
        cx.stroke();

        cx.fillStyle = '#f5d98a';

        cx.beginPath();
        cx.moveTo(x - 10, y - 10);
        cx.lineTo(x - 4, y - 27);
        cx.lineTo(x + 2, y - 13);
        cx.lineTo(x + 11, y - 24);
        cx.lineTo(x + 12, y - 7);
        cx.closePath();
        cx.fill();

        cx.fillStyle = '#071426';

        roundedRect(x - 10, y - 3, 20, 7, 3);
        cx.fill();

        cx.fillStyle = '#d9fbff';
        cx.fillRect(x - 7, y - 2, 14, 3);

        cx.fillStyle = '#ffffff';

        cx.beginPath();
        cx.arc(x - 12, y + 4, 4, 0, 7);
        cx.fill();

        cx.beginPath();
        cx.arc(x + 12, y + 4, 4, 0, 7);
        cx.fill();

        if (P.inv > 0) {
            cx.strokeStyle = `rgba(255,255,255,${.3 + .4 * Math.sin(t * 24)})`;
            cx.lineWidth = 3;

            cx.beginPath();
            cx.arc(x, y, 27, 0, 7);
            cx.stroke();
        }
    }

    function drawEnemySprite(e) {
        const bossUnit = e.ty === 9;
        const r = e.r;

        const pulse = 1 +
            Math.sin(t * (bossUnit ? 4 : 6) + e.x * .01) *
            .035 * motionScale;

        const x = e.x;
        const y = e.y;

        glow(
            x,
            y,
            r * (bossUnit ? 2.2 : 1.7),
            e.c,
            bossUnit ? .32 : .17
        );

        cx.fillStyle = '#0009';

        cx.beginPath();
        cx.ellipse(x, y + r * .78, r * .9, r * .32, 0, 0, 7);
        cx.fill();

        cx.save();
        cx.translate(x, y);
        cx.scale(pulse, pulse);

        if (bossUnit) {
            const palette = L % 5;

            cx.rotate(
                Math.sin(t * .6) * .08 * motionScale
            );

            cx.fillStyle = e.ph === 2 ? '#ff354f' : e.c;
            cx.strokeStyle = '#fff4';
            cx.lineWidth = 3;

            cx.beginPath();

            const points = 10;

            for (let i = 0; i < points; i++) {
                const a = i * Math.PI * 2 / points - Math.PI / 2;

                const rr = i % 2
                    ? r * .78
                    : r * 1.25;

                const px = Math.cos(a) * rr;
                const py = Math.sin(a) * rr;

                i
                    ? cx.lineTo(px, py)
                    : cx.moveTo(px, py);
            }

            cx.closePath();
            cx.fill();
            cx.stroke();

            cx.strokeStyle = palette === 1
                ? '#baf6ff'
                : '#fff8';

            cx.lineWidth = 4;

            cx.beginPath();
            cx.arc(
                0,
                0,
                r * 1.42,
                t * .8,
                t * .8 + Math.PI * 1.55
            );
            cx.stroke();

            cx.fillStyle = '#170c28';

            cx.beginPath();
            cx.arc(0, 0, r * .58, 0, 7);
            cx.fill();

            cx.fillStyle = palette === 2
                ? '#fff04a'
                : '#fff';

            cx.beginPath();
            cx.ellipse(-r * .22, -r * .08, r * .12, r * .2, -.2, 0, 7);
            cx.ellipse(r * .22, -r * .08, r * .12, r * .2, .2, 0, 7);
            cx.fill();

            cx.fillStyle = '#160b20';

            cx.beginPath();
            cx.arc(-r * .2, -r * .08, r * .06, 0, 7);
            cx.arc(r * .2, -r * .08, r * .06, 0, 7);
            cx.fill();

            if (palette === 0 || palette === 2) {
                cx.fillStyle = '#f4d38b';

                cx.beginPath();
                cx.moveTo(-r * .45, -r * .55);
                cx.lineTo(-r * .8, -r * 1.15);
                cx.lineTo(-r * .15, -r * .75);
                cx.fill();

                cx.beginPath();
                cx.moveTo(r * .45, -r * .55);
                cx.lineTo(r * .8, -r * 1.15);
                cx.lineTo(r * .15, -r * .75);
                cx.fill();
            }

        } else if (e.ty === 1) {
            const flap = Math.sin(t * 13 + x) *
                9 * motionScale;

            cx.fillStyle = e.c;

            cx.beginPath();
            cx.moveTo(-r * .25, 0);
            cx.quadraticCurveTo(-r * 1.5, -r - flap, -r * 1.3, r * .5);
            cx.lineTo(-r * .35, r * .35);
            cx.fill();

            cx.beginPath();
            cx.moveTo(r * .25, 0);
            cx.quadraticCurveTo(r * 1.5, -r - flap, r * 1.3, r * .5);
            cx.lineTo(r * .35, r * .35);
            cx.fill();

            cx.fillStyle = '#fff';

            cx.beginPath();
            cx.arc(0, 0, r * .72, 0, 7);
            cx.fill();

        } else if (e.ty === 2) {
            cx.fillStyle = e.c;

            roundedRect(
                -r,
                -r * .85,
                r * 2,
                r * 1.7,
                r * .35
            );

            cx.fill();

            cx.strokeStyle = '#fff9';
            cx.lineWidth = 3;
            cx.stroke();

            cx.fillStyle = '#3b1722';

            roundedRect(
                -r * .65,
                -r * .2,
                r * 1.3,
                r * .48,
                5
            );

            cx.fill();

            cx.fillStyle = '#fff1a6';

            cx.fillRect(-r * .42, -r * .08, r * .24, r * .12);
            cx.fillRect(r * .18, -r * .08, r * .24, r * .12);

            cx.fillStyle = '#fff';

            cx.beginPath();
            cx.moveTo(-r * .65, -r * .7);
            cx.lineTo(-r * .9, -r * 1.35);
            cx.lineTo(-r * .25, -r * .8);
            cx.fill();

        } else {
            cx.fillStyle = e.c;

            cx.beginPath();
            cx.moveTo(-r, r * .55);
            cx.quadraticCurveTo(-r * 1.15, -r * .8, 0, -r);
            cx.quadraticCurveTo(r * 1.15, -r * .8, r, r * .55);
            cx.quadraticCurveTo(0, r * 1.15, -r, r * .55);
            cx.fill();

            cx.fillStyle = '#ffffff66';

            cx.beginPath();
            cx.ellipse(-r * .32, -r * .38, r * .24, r * .12, -.5, 0, 7);
            cx.fill();

            cx.fillStyle = '#15203b';

            cx.beginPath();
            cx.arc(-r * .28, 0, r * .12, 0, 7);
            cx.arc(r * .28, 0, r * .12, 0, 7);
            cx.fill();
        }

        cx.restore();

        if (bossUnit) {
            const barW = r * 2.4;

            cx.fillStyle = '#170c20';

            roundedRect(
                x - barW / 2,
                y - r * 1.65,
                barW,
                6,
                3
            );

            cx.fill();

            cx.fillStyle = e.ph === 2
                ? '#ff354f'
                : '#ffd36a';

            roundedRect(
                x - barW / 2,
                y - r * 1.65,
                barW * Math.max(0, e.hp / e.mh),
                6,
                3
            );

            cx.fill();
        }
    }

    function drawExtraFX() {
        if (!P || !['play', 'pause', 'pick', 'end'].includes(st))
            return;

        const shakeX = 0;
        const shakeY = 0;

        const ox = W / 2 - P.x * Z + shakeX;
        const oy = H / 2 - P.y * Z + shakeY;

        cx.save();
        cx.translate(ox, oy);
        cx.scale(Z, Z);

        drawEnvironment(ox, oy);

        if (E) E.forEach(drawEnemySprite);

        if (P) drawHeroSprite();

        for (const bolt of lightningFx) {
            cx.globalAlpha = bolt.life / bolt.max;

            cx.strokeStyle = '#b8f8ff';
            cx.lineWidth = 5;
            cx.shadowBlur = 18;
            cx.shadowColor = '#5be8ff';

            cx.beginPath();
            cx.moveTo(bolt.x1, bolt.y1);

            const dx = bolt.x2 - bolt.x1;
            const dy = bolt.y2 - bolt.y1;

            for (let i = 1; i < 6; i++) {
                const f = i / 6;

                cx.lineTo(
                    bolt.x1 + dx * f + (Math.random() - .5) * 24,
                    bolt.y1 + dy * f + (Math.random() - .5) * 24
                );
            }

            cx.lineTo(bolt.x2, bolt.y2);
            cx.stroke();

            cx.shadowBlur = 0;
        }

        if (BU) {
            BU.forEach(b => {
                cx.globalAlpha = .35;

                cx.strokeStyle = CH[HI].bc || '#b8f8ff';
                cx.lineWidth = b.r * .8;

                cx.beginPath();

                cx.moveTo(
                    b.x - b.vx * .045,
                    b.y - b.vy * .045
                );

                cx.lineTo(b.x, b.y);
                cx.stroke();

                cx.globalAlpha = 1;
            });
        }

        cx.restore();

        if (bossIntro > 0) {
            const progress = 1 -
                bossIntro / (reducedMotion ? 1.1 : 3.2);

            const alpha = Math.min(1, bossIntro * 1.5);

            cx.save();

            cx.fillStyle = `rgba(90, 8, 35, ${.22 * alpha})`;
            cx.fillRect(0, 0, W, H);

            cx.strokeStyle = `rgba(255, 64, 105, ${.45 + Math.sin(t * 18) * .25})`;
            cx.lineWidth = 7;
            cx.strokeRect(5, 5, W - 10, H - 10);

            cx.textAlign = 'center';
            cx.shadowBlur = 22;
            cx.shadowColor = '#ff315c';

            cx.fillStyle = '#ffdf9a';
            cx.font = `900 ${Math.min(18, W / 22)}px system-ui`;

            cx.fillText(
                '⚠  WARNING — BOSS APPROACHING  ⚠',
                W / 2,
                H * .28
            );

            cx.fillStyle = '#ffffff';
            cx.font = `900 ${Math.min(42, W / 10)}px system-ui`;

            cx.fillText(
                bossIntroName.toUpperCase(),
                W / 2,
                H * .28 + 48 + (1 - progress) * 20
            );

            cx.shadowBlur = 0;

            cx.fillStyle = '#ffffffaa';
            cx.font = '700 12px system-ui';

            cx.fillText(
                'PREPARE YOURSELF',
                W / 2,
                H * .28 + 72
            );

            cx.restore();
        }

        if (lastDamageFlash > 0) {
            const a = Math.min(.3, lastDamageFlash * 1.2);

            cx.fillStyle = `rgba(255, 25, 65, ${a})`;
            cx.fillRect(0, 0, W, H);
        }

        floatingLabels.forEach((label, i) => {
            const a = Math.min(1, label.life * 1.8);

            cx.globalAlpha = a;
            cx.textAlign = 'center';
            cx.font = '800 13px system-ui';

            cx.fillStyle = '#07101d';

            const y = H * .16 + i * 25;

            roundedRect(
                W / 2 - 160,
                y - 17,
                320,
                25,
                12
            );

            cx.fill();

            cx.fillStyle = label.color;

            cx.fillText(
                label.text,
                W / 2,
                y
            );

            cx.globalAlpha = 1;
        });

        if (endlessMode || dailyMode) {
            cx.textAlign = 'left';
            cx.font = '800 12px system-ui';
            cx.fillStyle = '#fff';

            cx.fillText(
                endlessMode
                    ? `♾ ENDLESS · ROUND ${endlessRound}`
                    : '☀ DAILY CHALLENGE',
                14,
                105
            );
        }
    }

    draw = function () {
        baseDraw();
        drawExtraFX();
    };

    const baseHelp = help;

    help = function () {
        baseHelp();

        const panel = document.querySelector('#ui .pnl');

        if (panel) {
            panel.insertAdjacentHTML('beforeend', `
                <h3>New features</h3>

                <ul>
                    <li>
                        <b>Chain Lightning:</b>
                        choose it during level-ups to zap groups of enemies.
                        Upgrade it to increase jumps and damage.
                    </li>

                    <li>
                        <b>Daily Challenge:</b>
                        beat a tougher stage once per day for 150 bonus coins.
                    </li>

                    <li>
                        <b>Endless Survival:</b>
                        defeat boss after boss.
                        Each round gets tougher, and every third round grants bonus coins.
                    </li>

                    <li>
                        <b>Achievements:</b>
                        complete milestones to earn extra coins.
                    </li>
                </ul>
            `);
        }
    };

    cv.style.touchAction = 'none';

    cv.addEventListener('contextmenu', event =>
        event.preventDefault()
    );

    document.addEventListener(
        'gesturestart',
        event => event.preventDefault(),
        { passive: false }
    );

    const baseGift = gift;

    gift = function () {
        baseGift();
        checkAchievements();
    };

    window.addEventListener('resize', () => {
        const small =
            matchMedia('(pointer: coarse)').matches ||
            innerWidth < 700;

        window.MAX_ENEMIES = small ? 115 : 190;
        window.MAX_PARTICLES = small ? 150 : 260;
    });

    sv();

})();
