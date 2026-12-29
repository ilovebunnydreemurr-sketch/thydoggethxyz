'use strict';

/* ============================================
   Dashboard content
   Each channel is one row of tiles. Up/Down switches channel,
   Left/Right moves along the row.
   A tile opens a website (url) or a menu page (page), or shows a notification (message).
   ============================================ */
const CHANNELS = [
    {
        name: 'Games',
        tiles: [
            { icon: 'fa-skull', title: 'Bad Time Simulator', subtitle: 'UNDERTALE game on Roblox', url: 'https://www.roblox.com/games/123050718775627/UNDERTALE-Bad-Time-Simulator' },
            { icon: 'fa-dungeon', title: 'shenanigans on ze ruin', subtitle: 'Game on Roblox', url: 'https://www.roblox.com/games/73283830688784/shenanigans-on-ze-ruin' },
        ],
    },
    {
        name: 'Welcome',
        tiles: [
            { icon: 'fa-circle-info', title: 'About', subtitle: 'What is all this?', page: 'about' },
            { icon: 'fa-trophy', title: 'Your Achievements', subtitle: 'What you have unlocked', page: 'achievements' },
            { icon: 'fa-clock-rotate-left', title: 'Update Log', subtitle: "What's new", page: 'updates' },
        ],
    },
    {
        // To add one: copy a line, change the title and icon, and put the profile link in url.
        // Logos from fontawesome.com (Brands) need 'fa-brands' in front, like YouTube's.
        // message: shows a notification instead of opening a site.
        name: 'Socials',
        tiles: [
            { icon: 'fa-brands fa-youtube', title: 'YouTube', url: 'https://www.youtube.com/@thy_doggeth' },
            { icon: 'fa-brands fa-discord', title: 'Discord', message: 'username: thy_doggeth' },
        ],
    },
    {
        name: 'Other',
        tiles: [
            { icon: 'fa-gear', title: 'Settings', subtitle: 'Theme, sound & more', page: 'settings' },
        ],
    },
];

// The channel the dashboard opens on; the ones before it are reached with Up.
const START_CHANNEL = 'Welcome';

/* ============================================
   Achievements
   Unlocked by the "achievements" object further down. Saved in this browser only.
   ============================================ */
const socialTiles = () => CHANNELS.find((channel) => channel.name === 'Socials').tiles;

const ACHIEVEMENTS = [
    { id: 'start', icon: 'fa-power-off', name: 'First Flight', how: 'Start up thy_doggeth.xyz for the first time.' },
    { id: 'explorer', icon: 'fa-compass', name: 'Explorer', how: 'Visit every tab on the dashboard.' },
    { id: 'reader', icon: 'fa-book-open', name: 'Student', how: 'Look at everything on the About page.' },
    { id: 'socialAll', icon: 'fa-eye', name: 'Stalker', how: 'Visit all of my socials. Do you like me or something?' },
];

/* ============================================
   Update log (Welcome tab), newest first.
   To add an update, copy a block to the top and change the title, date and text.
   ============================================ */
const UPDATES = [
    {
        title: 'Version 2.0',
        date: 'December 19, 2026',
        text: "Version 2.0 is out! This is a complete rework of the main part of the thy_doggeth.xyz domain. Hope you like it! There's a ton of new stuff in here for you to explore and try. This update log will also explain every change that was added from now on.",
    },
];

/* ============================================
   Menu pages
   label / icon may be functions so settings can show their current value.
   tile: the title of a dashboard tile; selecting the item goes to that tile.
   ============================================ */
const onOff = (value) => (value ? 'ON' : 'OFF');

const PAGES = {
    about: {
        title: 'About',
        items: [
            {
                icon: 'fa-skull', label: 'Bad Time Simulator', tile: 'Bad Time Simulator',
                text: 'Description coming soon.',
            },
            {
                icon: 'fa-dungeon', label: 'shenanigans on ze ruin', tile: 'shenanigans on ze ruin',
                text: 'Description coming soon.',
            },
            {
                icon: 'fa-share-nodes', label: 'Socials', tile: 'YouTube', // the first tile of the Socials tab
                text: 'This is where you can find where I am around on the internet.',
            },
            {
                icon: 'fa-circle-question', label: 'What is thy_doggeth.xyz?',
                text: 'thy_doggeth.xyz is a personal self-hosted website that I have created to showcase my projects that I am working on, and to provide useful resources that I have. I also made this website look like the Xbox 360 Kinect NXE dashboard because I am an OG Xbox 360 user and I wanted to make a dashboard-like website that is fun to use and navigate. Yes, I did use AI to help assist me in making this website. I am not very good at web development as you may have already guessed. I mean sure, you can use inspect element to see the source code but all you will see is a mess. Anyways, I plan to add a lot more cool stuff in here, so keep an eye out on this website!',
            },
            { icon: 'fa-arrow-left', label: 'Back', back: true, text: 'Return to the dashboard.' },
        ],
    },
    achievements: {
        title: () => `Your Achievements: ${achievements.count()}\u00a0/\u00a0${ACHIEVEMENTS.length}`,
        items: [
            ...ACHIEVEMENTS.map(({ id, icon, name, how }) => ({
                icon: () => (achievements.has(id) ? icon : 'fa-lock'),
                label: name,
                locked: () => !achievements.has(id),
                text: () => (achievements.has(id) ? `${how}\nUnlocked on ${achievements.date(id)}` : `${how}\nLocked`),
            })),
            { icon: 'fa-arrow-left', label: 'Back', back: true, text: 'Return to the dashboard.' },
        ],
    },
    updates: {
        title: 'Update Log',
        items: [
            ...UPDATES.map(({ title, date, text }) => ({ icon: 'fa-tag', label: title, text: `${text}\n${date}` })),
            { icon: 'fa-arrow-left', label: 'Back', back: true, text: 'Return to the dashboard.' },
        ],
    },
    settings: {
        title: 'Settings',
        items: [
            {
                icon: 'fa-moon', label: () => `Dark Mode: ${onOff(settings.darkMode)}`, toggle: 'darkMode',
                text: 'Switch between the default light theme and the dark theme.',
            },
            {
                icon: () => (settings.sound ? 'fa-volume-high' : 'fa-volume-xmark'),
                label: () => `Sound: ${onOff(settings.sound)}`, toggle: 'sound',
                text: 'Enable or disable all interface sound effects.',
            },
            {
                icon: 'fa-power-off', label: () => `Startup Animation: ${onOff(settings.startupAnimation)}`, toggle: 'startupAnimation',
                text: 'Play the startup animation after the start screen each time you open the site.',
            },
            {
                icon: 'fa-tag', label: () => `Show Version: ${onOff(settings.showVersion)}`, toggle: 'showVersion',
                text: 'Show or hide the dashboard version label at the bottom of the screen.',
            },
            {
                icon: 'fa-trash-can', clear: true,
                label: () => ({ idle: 'Clear Data', armed: 'Select again to confirm', done: 'Data cleared' }[clearData.step]),
                text: 'Delete everything this site has saved in your browser: your settings and your achievements. This cannot be undone. Anything else outside of the main site is not affected.',
            },
            { icon: 'fa-arrow-left', label: 'Back', back: true, text: 'Return to the dashboard.' },
        ],
    },
};

/* ============================================
   Timings and sounds
   ============================================ */
const TIMINGS = {
    press: 130,          // tile / menu press flash
    selectDelay: 220,    // pause between pressing and acting
    launchMin: 1200,     // the loading screen always spins at least this long, even if the site answers instantly
    launchTimeout: 10000,// give up if the site hasn't answered by then
    launchDone: 900,     // time for the "loading done" sound + green pulse (0.6 s) before leaving
    launchFail: 2600,    // how long "Couldn't connect" shows before going back to the menu
    pageOpen: 380,
    pageClose: 380,
    bootIntro: 2400,     // startup animation + tune (introtune.mp3 is 2.66 s), until the title starts gliding
    // When each piece of "thy_doggeth" appears (ms after the tune starts): one per note of
    // introtune.mp3 ".xyz" lands in one go on the last note.
    introNotes: [30, 304, 440, 713, 986, 1122, 1395, 1667],
    bootGlide: 1000,     // the title gliding up into the top-right corner
    bootFade: 800,
    wheelCooldown: 380,
    toast: 3800,         // how long "Achievement unlocked" stays
    toastMessage: 6000,  // how long a tile's message stays (Discord username)
};

// Each tile after the focused one is drawn smaller, as if further away.
const ROW_SCALES = [1, 0.8, 0.77, 0.74, 0.71, 0.68];
const ROW_GAP = 0.025; // small gap between tiles (fraction of tile width) // tiles almost touch, like the NXE row (fraction of the focused tile width)
const ROW_DROP = 0; // move the smaller tiles down (fraction of the focused tile's height); they're centred, like the NXE

const SOUNDS = {
    select: 'assets/sounds/select.wav',
    tileright: 'assets/sounds/tileright.wav',
    tileleft: 'assets/sounds/tileleft.wav',
    back: 'assets/sounds/back.wav',
    infofocus: 'assets/sounds/infofocus.wav',
    infoselect: 'assets/sounds/infoselect.wav',
    tilesopen: 'assets/sounds/tilesopen.wav',
    tilesclose: 'assets/sounds/tilesclose.wav',
    tabup: 'assets/sounds/tabup.wav',
    tabdown: 'assets/sounds/tabdown.wav',
    loadingloop: 'assets/sounds/loadingloop.wav', // WAV, not MP3: MP3 adds silence that breaks the loop
    loadingdone: 'assets/sounds/loadingdone.mp3',
    startup: 'assets/sounds/introtune.mp3', // your startup tune
    achievement: 'assets/sounds/achievement.wav',
    edgebump: 'assets/sounds/edgebump.wav', // nothing further that way
    warning: 'assets/sounds/warning.wav', // Clear Data asks to confirm
    datadeleted: 'assets/sounds/datadeleted.wav',
};

// Volume of each sound: 1 = as recorded, 0.5 = half, 2 = double.
// Sounds that aren't listed play at 1.
const VOLUMES = {
    startup: 0.7,
};

/* ============================================
   State
   ============================================ */
const settings = {
    darkMode: false,
    sound: true,
    showVersion: true,
    startupAnimation: true,
};

const state = {
    booting: true,
    channel: Math.max(0, CHANNELS.findIndex((channel) => channel.name === START_CHANNEL)),
    focus: CHANNELS.map(() => 0), // focused tile index per channel
    page: null,                   // key of the open page, or null
    pageIndex: 0,
    busy: false,                  // true while a page is opening/closing
    launching: false,
    lastWheel: 0,
};

const DOM = {};

/* ============================================
   Audio
   Browsers only allow sound after the visitor clicks, taps or presses a key.
   The power-on screen asks for exactly that, which unlocks audio here.
   ============================================ */
const audio = {
    context: null,
    buffers: {},

    init() {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        this.context = new Ctx();
        Object.entries(SOUNDS).forEach(([name, path]) => {
            fetch(path)
                .then((r) => r.arrayBuffer())
                .then((data) => this.context.decodeAudioData(data))
                .then((buffer) => {
                    this.buffers[name] = buffer;
                    if (name === 'loadingdone') {
                        this.makeFailSound(buffer)
                            .then((fail) => { this.buffers.loadingfail = fail; })
                            .catch(() => {});
                    }
                })
                .catch(() => {});
        });
    },

    unlock() {
        if (this.context && this.context.state === 'suspended') {
            this.context.resume().catch(() => {});
        }
    },

    play(name) {
        if (!settings.sound || !this.context || !this.buffers[name]) return;
        this.unlock();
        const source = this.context.createBufferSource();
        source.buffer = this.buffers[name];
        const gain = this.context.createGain();
        gain.gain.value = VOLUMES[name] || 1;
        source.connect(gain).connect(this.context.destination);
        source.start(0);
    },

    /* Play a sound on repeat until stopLoop(). The buffer's end must flow
       straight into its start (the generated loading loop does). */
    loop: null,

    playLoop(name) {
        this.stopLoop(0);
        const buffer = this.buffers[name];
        if (!settings.sound || !this.context || !buffer) return;
        this.unlock();

        const gain = this.context.createGain();
        gain.gain.value = VOLUMES[name] || 1;
        gain.connect(this.context.destination);
        const source = this.context.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(gain);
        source.start(this.context.currentTime + 0.03);
        this.loop = { sources: [source], gain };
    },

    stopLoop(fadeSeconds = 0.15) {
        if (!this.loop) return;
        const { sources, gain } = this.loop;
        const now = this.context.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(gain.gain.value, now);
        gain.gain.linearRampToValueAtTime(0, now + fadeSeconds);
        sources.forEach((source) => {
            try { source.stop(now + fadeSeconds + 0.02); } catch (e) { /* already stopped */ }
        });
        this.loop = null;
    },

    /* The "couldn't connect" sound, made from the loading-done chime so the two
       belong together: the same chime played twice, falling (lower, then lower
       again), a bit darker and softer. Like the done sound, but disappointed. */
    makeFailSound(done) {
        const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        if (!OfflineCtx) return Promise.reject(new Error('no offline audio'));
        const FAIL = {
            hits: [
                // Pitching down also slows a sound, so the drops stay small to keep it snappy
                { at: 0, semitones: -1, gain: 0.85 },    // just under the done chime
                { at: 0.085, semitones: -6, gain: 0.8 }, // falls a fourth: a gentle "nope", not a scary one
            ],
            tone: 2700,   // low-pass cutoff in Hz: a little darker than the bright done chime
            length: 0.75, // seconds; the tail fades out by then
        };
        const rate = done.sampleRate;
        const ctx = new OfflineCtx(done.numberOfChannels, Math.ceil(rate * FAIL.length), rate);
        const fade = ctx.createGain();
        fade.gain.setValueAtTime(1, 0);
        fade.gain.setValueAtTime(1, FAIL.length * 0.45);
        fade.gain.linearRampToValueAtTime(0, FAIL.length);
        fade.connect(ctx.destination);
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = FAIL.tone;
        filter.Q.value = 0.5;
        filter.connect(fade);
        FAIL.hits.forEach(({ at, semitones, gain }) => {
            const source = ctx.createBufferSource();
            source.buffer = done;
            source.playbackRate.value = Math.pow(2, semitones / 12);
            const level = ctx.createGain();
            level.gain.value = gain;
            source.connect(level).connect(filter);
            source.start(at);
        });
        return ctx.startRendering();
    },

    /* Startup sound: plays as the startup animation begins (boot.start()). */
    playStartupSound() {
        this.play('startup');
    },
};

/* ============================================
   Helpers
   ============================================ */
function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function resolve(value) {
    return typeof value === 'function' ? value() : value;
}

function flashPressed(node) {
    node.classList.add('pressed');
    setTimeout(() => node.classList.remove('pressed'), TIMINGS.press);
}

/* ============================================
   Dashboard: channels and tiles
   ============================================ */
// Brand logos have their own font; everything else is a solid icon.
function iconClass(icon) {
    return icon.startsWith('fa-brands') ? icon : `fa-solid ${icon}`;
}

const dashboard = {
    rows: [],
    labels: [],

    build() {
        const inner = el('div', 'channel-list-inner');
        DOM.channelList.appendChild(inner);
        DOM.channelInner = inner;

        CHANNELS.forEach((channel, ci) => {
            const label = el('div', 'channel-label', channel.name);
            label.addEventListener('click', () => {
                if (this.canInteract()) this.goToChannel(ci);
            });
            inner.appendChild(label);
            this.labels.push(label);

            const row = el('div', 'channel-row');
            channel.tiles.forEach((tile, ti) => {
                row.appendChild(this.buildTile(tile, ci, ti));
            });
            DOM.stage.appendChild(row);
            this.rows.push(row);
        });

        DOM.nextChannel.addEventListener('click', () => {
            if (this.canInteract()) this.goToChannel(state.channel + 1);
        });
    },

    buildTile(tile, ci, ti) {
        const node = el('div', 'tile');
        const face = el('div', 'tile-face');
        face.appendChild(el('span', 'tape'));

        const icon = el('div', 'tile-icon');
        icon.appendChild(el('i', iconClass(tile.icon)));
        face.appendChild(icon);

        const text = el('div', 'tile-text');
        text.appendChild(el('div', 'tile-title', tile.title));
        if (tile.subtitle) text.appendChild(el('div', 'tile-subtitle', tile.subtitle));
        if (tile.subtitle) node.title = tile.subtitle; // NXE tiles show only the name; the subtitle shows on hover
        face.appendChild(text);

        node.appendChild(face);
        node.addEventListener('click', () => {
            if (!this.canInteract() || ci !== state.channel) return;
            if (state.focus[ci] === ti) {
                this.select();
            } else {
                this.setFocus(ti);
            }
        });
        return node;
    },

    canInteract() {
        return !state.booting && !state.launching && !state.busy && !state.page;
    },

    // Position every tile and row for the current channel + focus.
    layout() {
        const width = DOM.stage.offsetWidth;
        const height = DOM.stage.offsetHeight;

        this.rows.forEach((row, ci) => {
            const rel = ci - state.channel;
            row.classList.toggle('current', rel === 0);
            row.style.opacity = rel === 0 ? '1' : '0';
            row.style.transform = `translate3d(0, ${rel * 70}%, 0)`;

            const focus = state.focus[ci];
            let x = 0;
            Array.from(row.children).forEach((tile, ti) => {
                const r = ti - focus;
                let scale;
                let tx;
                let opacity = 1;

                if (r < 0) {
                    // The tile just before the focused one peeks in from the left
                    // edge (like the NXE); earlier ones are off-screen.
                    scale = ROW_SCALES[1];
                    tx = r * (width * scale + width * ROW_GAP);
                    opacity = r === -1 ? 1 : 0;
                } else {
                    scale = ROW_SCALES[Math.min(r, ROW_SCALES.length - 1)];
                    tx = x;
                    x += width * scale + width * ROW_GAP;
                }
                const ty = r === 0 ? 0 : height * ROW_DROP;

                tile.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
                tile.style.opacity = String(opacity);
                tile.style.zIndex = String(100 - Math.abs(r));
                tile.style.pointerEvents = r < -1 ? 'none' : '';
                tile.classList.toggle('focused', r === 0);
            });
        });

        // Channel names: the current one sits right above the tiles,
        // earlier channels stack above it, later ones are hidden.
        this.labels.forEach((label, ci) => {
            label.classList.toggle('current', ci === state.channel);
            label.classList.toggle('after', ci > state.channel);
        });
        const labelHeight = this.labels[0] ? this.labels[0].offsetHeight : 0;
        const hiddenAfter = CHANNELS.length - 1 - state.channel;
        DOM.channelInner.style.transform = `translateY(${hiddenAfter * labelHeight}px)`;

        const next = CHANNELS[state.channel + 1];
        DOM.nextChannel.classList.toggle('hidden', !next);
        DOM.nextChannelName.textContent = next ? next.name : '';
    },

    setFocus(index) {
        const tiles = CHANNELS[state.channel].tiles;
        const target = Math.max(0, Math.min(tiles.length - 1, index));
        const current = state.focus[state.channel];
        if (target === current) return false;
        state.focus[state.channel] = target;
        audio.play(target > current ? 'tileright' : 'tileleft');
        this.layout();
        return true;
    },

    // These return false when there is nothing further that way.
    move(delta) {
        return this.setFocus(state.focus[state.channel] + delta);
    },

    goToChannel(index) {
        if (index < 0 || index >= CHANNELS.length || index === state.channel) return false;
        audio.play(index < state.channel ? 'tabup' : 'tabdown');
        state.channel = index;
        this.layout();
        achievements.sawChannel(CHANNELS[index].name);
        return true;
    },

    // Go to the tile with this title, whichever channel it is in.
    goToTile(title) {
        const ci = CHANNELS.findIndex((channel) => channel.tiles.some((tile) => tile.title === title));
        if (ci < 0) return;
        const ti = CHANNELS[ci].tiles.findIndex((tile) => tile.title === title);
        if (ci === state.channel) {
            this.setFocus(ti);
        } else {
            state.focus[ci] = ti;
            this.goToChannel(ci);
        }
    },

    select() {
        const ci = state.channel;
        const ti = state.focus[ci];
        const tile = CHANNELS[ci].tiles[ti];
        const node = this.rows[ci].children[ti];

        audio.play('select');
        flashPressed(node);
        state.busy = true;

        setTimeout(() => {
            state.busy = false;
            if (tile.url) {
                launch(tile.title, tile.url);
            } else if (tile.page) {
                pages.open(tile.page);
            } else if (tile.message) {
                toast.show({ icon: tile.icon, heading: tile.title, text: tile.message, time: TIMINGS.toastMessage, sound: 'achievement' });
                achievements.opened(tile.title);
            }
        }, TIMINGS.selectDelay);
    },
};

/* ============================================
   Loading screen states
   ============================================ */
const loadingScreen = {
    cleanup: 0,

    show(verb, name) {
        clearTimeout(this.cleanup);
        DOM.launchOverlay.classList.remove('done', 'failed');
        DOM.launchOverlay.classList.add('active');
        this.text(verb, name);
    },
    done(verb, name) {
        DOM.launchOverlay.classList.remove('failed');
        DOM.launchOverlay.classList.add('done');
        this.text(verb, name);
    },
    fail(verb, name) {
        DOM.launchOverlay.classList.remove('done');
        DOM.launchOverlay.classList.add('failed');
        this.text(verb, name);
    },
    // Fade out. The squares keep their green/red look until the fade has
    // finished, so the blue loading animation doesn't show up while it fades.
    hide() {
        const overlay = DOM.launchOverlay;
        overlay.classList.remove('active');
        clearTimeout(this.cleanup);
        this.cleanup = setTimeout(() => {
            if (!overlay.classList.contains('active')) overlay.classList.remove('done', 'failed');
        }, 400); // a little longer than the overlay's 0.35 s fade
    },
    text(verb, name) {
        DOM.launchVerb.textContent = verb;
        DOM.launchName.textContent = name;
    },
};

/* ============================================
   Launching another site
   While the squares spin, the site is actually contacted in the background.
   - It answers: the squares turn green and the site opens. The connection is
     already set up by then, so the site itself also opens a bit faster.
   - One of our own sites can't be reached (down, no internet, or no answer within launchTimeout):
     "Couldn't connect" shows in red, then it's back to the menu.
   Browsers don't let one site see another site's actual load progress, so this
   can tell "answered" from "unreachable", but not a percentage. (A site that
   answers with an error page still counts as "answered".)
   Backspace (or swipe right) cancels while it's loading.
   ============================================ */
function isOwnSite(url) {
    return /(^|\.)thy_doggeth\.xyz$/.test(new URL(url).hostname);
}

const launcher = {
    run: null,

    start(title, url) {
        if (state.launching) return;
        state.launching = true;
        const run = { title, url, cancelled: false, finished: false, controller: window.AbortController ? new AbortController() : null };
        this.run = run;
        loadingScreen.show('Loading', title);
        audio.playLoop('loadingloop');

        const started = performance.now();
        this.ping(url, run.controller).then((answered) => {
            if (run.cancelled) return;
            // Some big sites (YouTube, X, Xbox) refuse this check even though they work, and
            // ad blockers can stop it too. So other people's sites open anyway when online.
            const ok = answered || (!isOwnSite(url) && navigator.onLine !== false);
            const wait = Math.max(0, TIMINGS.launchMin - (performance.now() - started));
            setTimeout(() => {
                if (run.cancelled) return;
                run.finished = true;
                audio.stopLoop();
                if (ok) {
                    achievements.opened(title);
                    audio.play('loadingdone');
                    loadingScreen.done('Opening', title);
                    setTimeout(() => { window.location.href = url; }, TIMINGS.launchDone);
                } else {
                    audio.play('loadingfail');
                    loadingScreen.fail("Couldn't connect to", title);
                    setTimeout(() => {
                        if (this.run !== run) return;
                        loadingScreen.hide();
                        state.launching = false;
                        this.run = null;
                    }, TIMINGS.launchFail);
                }
            }, wait);
        });
    },

    // Resolves true when the site answers at all, false if it can't be reached in time.
    ping(url, controller) {
        if (!window.fetch) return Promise.resolve(true); // very old browser: just go
        const request = fetch(url, {
            mode: 'no-cors',          // we only need to know it answered, not read it
            credentials: 'include',   // same kind of connection the real visit will reuse
            cache: 'no-store',        // really ask the server, don't trust a cached copy
            signal: controller ? controller.signal : undefined,
        }).then(() => true, () => false);
        const timeout = new Promise((resolve) => {
            setTimeout(() => {
                if (controller) controller.abort();
                resolve(false);
            }, TIMINGS.launchTimeout);
        });
        return Promise.race([request, timeout]);
    },

    // Back out while it's still loading (not once it's opening or showing an error).
    cancel() {
        const run = this.run;
        if (!run || run.finished) return;
        run.cancelled = true;
        if (run.controller) run.controller.abort();
        this.run = null;
        audio.stopLoop();
        audio.play('back');
        loadingScreen.hide();
        state.launching = false;
    },

    reset() {
        if (this.run) {
            this.run.cancelled = true;
            if (this.run.controller) this.run.controller.abort();
        }
        this.run = null;
    },
};

function launch(title, url) {
    launcher.start(title, url);
}

// When the visitor comes back with the browser's Back button, the page may be
// restored exactly as it was left (still showing "Loading"). Start it up again.
window.addEventListener('pageshow', (e) => {
    if (e.persisted) boot.reset();
});

/* ============================================
   Menu pages (About, Settings)
   ============================================ */
// Where the mouse was last seen.
const mouse = { x: -1, y: -1 };
document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

const pages = {
    nodes: {},   // key -> page element
    items: {},   // key -> item elements

    build() {
        Object.entries(PAGES).forEach(([key, page]) => {
            const root = el('section', 'page');
            root.appendChild(el('h1', 'page-title'));

            const main = el('div', 'page-main');
            const menu = el('div', 'page-menu');
            const panel = el('div', 'page-panel');
            const description = el('p', 'page-description');
            panel.appendChild(description);

            const itemNodes = page.items.map((item, index) => {
                const node = el('div', 'page-item' + (item.back ? ' back-item' : ''));
                node.appendChild(el('i', 'fa-solid menu-icon'));
                node.appendChild(el('span', 'item-label'));
                if (item.tile) node.appendChild(el('i', 'fa-solid fa-arrow-right item-arrow'));

                node.addEventListener('click', () => {
                    if (state.page !== key || state.busy) return;
                    this.setActive(index, false);
                    this.select();
                });
                node.addEventListener('mousemove', (e) => {
                    // When the list scrolls, another row slides under a mouse that is lying
                    // still. Only a mouse that really moved may change the selection.
                    if (e.clientX === mouse.x && e.clientY === mouse.y) return;
                    if (state.page !== key || state.busy || state.pageIndex === index) return;
                    this.setActive(index);
                });
                menu.appendChild(node);
                return node;
            });

            main.appendChild(menu);
            main.appendChild(panel);
            root.appendChild(main);
            root.appendChild(buildHints('page'));

            DOM.pageHost.appendChild(root);
            this.nodes[key] = root;
            this.items[key] = itemNodes;
            root._description = description;
            this.refresh(key);
        });
    },

    // Re-draw labels and icons (settings show their current value).
    refresh(key) {
        const title = resolve(PAGES[key].title);
        this.nodes[key].setAttribute('aria-label', title);
        this.nodes[key].querySelector('.page-title').textContent = title;
        PAGES[key].items.forEach((item, index) => {
            const node = this.items[key][index];
            node.querySelector('.menu-icon').className = `fa-solid menu-icon ${resolve(item.icon)}`;
            node.querySelector('.item-label').textContent = resolve(item.label);
            node.classList.toggle('locked', Boolean(resolve(item.locked)));
        });
    },

    open(key) {
        if (state.busy || state.page) return;
        state.busy = true;
        state.page = key;
        audio.play('tilesclose');
        this.refresh(key);
        this.setActive(0, false);
        this.nodes[key].classList.add('active');
        setTimeout(() => { state.busy = false; }, TIMINGS.pageOpen);
    },

    // after: optional, runs once the dashboard is back.
    close(after, sound = 'back') {
        if (state.busy || !state.page) return;
        state.busy = true;
        clearData.disarm();
        audio.play(sound);
        const node = this.nodes[state.page];
        setTimeout(() => {
            node.classList.remove('active');
            state.page = null;
            audio.play('tilesopen');
            setTimeout(() => {
                state.busy = false;
                if (after) after();
            }, TIMINGS.pageClose);
        }, 180);
    },

    setActive(index, playSound = true) {
        const key = state.page;
        if (!key) return;
        const item = PAGES[key].items[index];
        if (index !== state.pageIndex) clearData.disarm();
        state.pageIndex = index;
        this.items[key].forEach((node, i) => node.classList.toggle('active', i === index));
        this.items[key][index].scrollIntoView({ block: 'nearest' });
        const description = this.nodes[key]._description;
        description.textContent = resolve(item.text) || '';
        description.parentNode.scrollTop = 0;
        if (key === 'about' && !item.back) achievements.sawAbout(item.label);
        if (playSound) audio.play('infofocus');
    },

    move(delta) {
        const count = PAGES[state.page].items.length;
        const next = Math.max(0, Math.min(count - 1, state.pageIndex + delta));
        if (next === state.pageIndex) return false;
        this.setActive(next);
        return true;
    },

    select() {
        const key = state.page;
        const item = PAGES[key].items[state.pageIndex];
        flashPressed(this.items[key][state.pageIndex]);

        if (item.back) {
            this.close();
        } else if (item.tile) {
            // Close the menu first, then slide over, so the visitor sees where the tile is.
            this.close(() => dashboard.goToTile(item.tile), 'select');
        } else if (item.clear) {
            clearData.select();
        } else if (item.toggle) {
            // Play the click before muting, so turning sound off still clicks once.
            if (settings.sound) audio.play('infoselect');
            settings[item.toggle] = !settings[item.toggle];
            saveSettings();
            applySettings();
            this.refresh(key);
            if (settings.sound && item.toggle === 'sound') audio.play('infoselect');
        } else {
            audio.play('infoselect');
        }
    },
};

/* ============================================
   Control hints
   Both sets are built; CSS shows the keyboard one or the touch one
   depending on the body's input-touch class (see inputMode below).
   A key is either an icon ('fa-...') or plain text.
   ============================================ */
const HINTS = {
    dashboard: {
        keyboard: [
            { keys: ['fa-arrow-left', 'fa-arrow-right', 'fa-arrow-up', 'fa-arrow-down'], label: 'Navigate' },
            { keys: ['Enter'], label: 'Select' },
        ],
        touch: [
            { keys: ['fa-up-down-left-right'], label: 'Swipe to navigate' },
            { keys: ['fa-hand-pointer'], label: 'Tap to select' },
        ],
    },
    page: {
        keyboard: [
            { keys: ['fa-arrow-up', 'fa-arrow-down'], label: 'Navigate' },
            { keys: ['Enter'], label: 'Select' },
            { keys: ['Backspace'], label: 'Back' },
        ],
        touch: [
            { keys: ['fa-hand-pointer'], label: 'Tap to select' },
            { keys: ['fa-arrow-right-long'], label: 'Swipe right to go back' },
        ],
    },
};

function buildHintSet(hints, className) {
    const set = el('div', `hint-set ${className}`);
    hints.forEach(({ keys, label }) => {
        const hint = el('div', 'hint');
        const cap = el('span', 'key-cap');
        keys.forEach((key) => {
            if (key.startsWith('fa-')) cap.appendChild(el('i', `fa-solid ${key}`));
            else cap.appendChild(document.createTextNode(key));
        });
        hint.appendChild(cap);
        hint.appendChild(el('span', '', label));
        set.appendChild(hint);
    });
    return set;
}

function buildHints(context) {
    const hints = el('div', 'button-hints');
    hints.appendChild(buildHintSet(HINTS[context].keyboard, 'hint-set-keyboard'));
    hints.appendChild(buildHintSet(HINTS[context].touch, 'hint-set-touch'));
    return hints;
}

/* Keyboard or touch? Start from what the device says, then follow what the
   visitor actually uses (a laptop with a touch screen can do both). */
const inputMode = {
    init() {
        const touchFirst = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        this.set(touchFirst ? 'touch' : 'keyboard');
        window.addEventListener('keydown', () => this.set('keyboard'));
        window.addEventListener('pointerdown', (e) => {
            this.set(e.pointerType === 'touch' ? 'touch' : 'keyboard');
        }, { passive: true });
    },

    set(mode) {
        document.body.classList.toggle('input-touch', mode === 'touch');
    },
};

/* ============================================
   Settings persistence
   ============================================ */
const SETTINGS_KEY = 'xpigeon_settings';

function loadSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
        // Older versions stored these names; keep reading them.
        if (typeof saved.isDarkMode === 'boolean') settings.darkMode = saved.isDarkMode;
        if (typeof saved.isAudioMuted === 'boolean') settings.sound = !saved.isAudioMuted;
        if (typeof saved.showVersion === 'boolean') settings.showVersion = saved.showVersion;
        if (typeof saved.startupAnimation === 'boolean') settings.startupAnimation = saved.startupAnimation;
    } catch (e) {
        console.warn('Could not load settings:', e);
    }
}

function saveSettings() {
    try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify({
            isDarkMode: settings.darkMode,
            isAudioMuted: !settings.sound,
            showVersion: settings.showVersion,
            startupAnimation: settings.startupAnimation,
        }));
    } catch (e) {
        console.warn('Could not save settings:', e);
    }
}

function applySettings() {
    document.body.classList.toggle('dark-theme', settings.darkMode);
    DOM.dashboardVersion.style.display = settings.showVersion ? '' : 'none';
}

/* ============================================
   Achievements: what's unlocked, and the "unlocked" message
   ============================================ */
const ACHIEVEMENTS_KEY = 'xpigeon_achievements';

// The notification at the bottom. One at a time: if one is already up, a tile's
// message waits for it, and waiting achievements follow after that.
const toast = {
    showing: null,
    next: null,

    show(message) {
        if (this.showing) {
            if (this.showing.text !== message.text) this.next = message;
            return;
        }
        this.showing = message;
        DOM.toastIcon.className = iconClass(message.icon);
        DOM.toastHeading.textContent = message.heading;
        DOM.toastName.textContent = message.text;
        DOM.toast.classList.add('active');
        audio.play(message.sound);
        setTimeout(() => {
            DOM.toast.classList.remove('active');
            setTimeout(() => {
                this.showing = null;
                const next = this.next;
                this.next = null;
                if (next) this.show(next);
                else achievements.showNext();
            }, 500);
        }, message.time);
    },
};

const achievements = {
    // unlocked: id -> time; unseen: unlocked, but the message hasn't been shown yet
    // (opening a site leaves the page first, so it shows on the next visit).
    data: { unlocked: {}, unseen: [], channels: [], about: [], socials: [] },

    load() {
        try {
            const saved = JSON.parse(localStorage.getItem(ACHIEVEMENTS_KEY) || '{}') || {};
            if (saved.unlocked && typeof saved.unlocked === 'object') this.data.unlocked = saved.unlocked;
            ['unseen', 'channels', 'about', 'socials'].forEach((list) => {
                if (Array.isArray(saved[list])) this.data[list] = saved[list];
            });
        } catch (e) {
            console.warn('Could not load achievements:', e);
        }
    },

    save() {
        if (clearData.step === 'done') return; // just cleared: don't write it back
        try {
            localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(this.data));
        } catch (e) {
            console.warn('Could not save achievements:', e);
        }
    },

    has(id) { return Boolean(this.data.unlocked[id]); },
    count() { return ACHIEVEMENTS.filter(({ id }) => this.has(id)).length; },
    date(id) {
        const when = new Date(this.data.unlocked[id]);
        const day = when.toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' });
        // 12 or 24 hour clock, whichever the visitor's browser uses.
        const time = when.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
        return `${day} at ${time}`;
    },

    unlock(id) {
        if (this.has(id)) return;
        this.data.unlocked[id] = Date.now();
        this.data.unseen.push(id);
        this.save();
        this.showNext();
    },

    // Remember something in one of the lists; returns the list.
    note(list, value) {
        if (!this.data[list].includes(value)) {
            this.data[list].push(value);
            this.save();
        }
        return this.data[list];
    },

    visited() {
        this.unlock('start');
        this.sawChannel(CHANNELS[state.channel].name);
        setTimeout(() => this.showNext(), 1600); // once the dashboard has settled
    },

    sawChannel(name) {
        const seen = this.note('channels', name);
        if (CHANNELS.every((channel) => seen.includes(channel.name))) this.unlock('explorer');
    },

    sawAbout(label) {
        const seen = this.note('about', label);
        if (PAGES.about.items.every((item) => item.back || seen.includes(item.label))) this.unlock('reader');
    },

    opened(title) {
        const channel = CHANNELS.find(({ tiles }) => tiles.some((tile) => tile.title === title));
        if (channel && channel.name === 'Socials') this.sawSocial(title);
    },

    sawSocial(title) {
        const visited = this.note('socials', title);
        const all = socialTiles();
        const seen = all.filter((tile) => visited.includes(tile.title)).length;
        if (seen === all.length) this.unlock('socialAll');
    },

    // Show waiting messages one at a time, never over the startup or loading screen.
    showNext() {
        if (toast.showing || state.launching || document.body.classList.contains('booting')) return;
        const id = this.data.unseen.shift();
        if (!id) return;
        this.save();
        const achievement = ACHIEVEMENTS.find((a) => a.id === id);
        if (!achievement) { this.showNext(); return; }

        toast.show({ icon: achievement.icon, heading: 'Achievement unlocked', text: achievement.name, time: TIMINGS.toast, sound: 'achievement' });
    },
};

/* ============================================
   Clear Data (Settings): select once to arm it, again to confirm.
   Removes only this site's own keys. The other sites are on their own
   subdomains, so the browser keeps their data separately.
   ============================================ */
const clearData = {
    step: 'idle', // idle -> armed -> done
    armedAt: 0,

    select() {
        if (this.step === 'idle') {
            this.step = 'armed';
            this.armedAt = performance.now();
            audio.play('warning');
            pages.refresh('settings');
            return;
        }
        // Ignore an accidental double click.
        if (this.step !== 'armed' || performance.now() - this.armedAt < 350) return;
        this.step = 'done';
        state.busy = true;
        try {
            [SETTINGS_KEY, ACHIEVEMENTS_KEY].forEach((key) => localStorage.removeItem(key));
        } catch (e) {
            console.warn('Could not clear data:', e);
        }
        audio.play('datadeleted');
        pages.refresh('settings');
        setTimeout(() => window.location.reload(), 1200); // start over, like a first visit
    },

    disarm() {
        if (this.step !== 'armed') return;
        this.step = 'idle';
        pages.refresh('settings');
    },
};

/* ============================================
   Power-on: "Press Enter" screen, then startup animation
   ============================================ */
// Plays every time the site is opened, including coming back with the Back button.
const boot = {
    started: false,
    pieceTimers: [],

    init() {
        DOM.bootScreen.addEventListener('click', () => this.start());
    },

    // Put everything back to the "Press Enter" screen.
    reset() {
        this.started = false;
        state.booting = true;
        state.launching = false;
        state.busy = false;

        audio.stopLoop(0);
        launcher.reset();
        DOM.launchOverlay.classList.remove('active', 'done', 'failed');
        if (state.page) {
            pages.nodes[state.page].classList.remove('active');
            state.page = null;
        }

        DOM.bootScreen.classList.remove('intro', 'fade-out', 'glide');
        DOM.bootPress.classList.remove('hidden');
        this.restTitle();
        clearTimeout(this.timer);
        this.pieceTimers.forEach(clearTimeout);
        this.pieceTimers = [];
        document.body.classList.remove('entering');
        document.body.classList.add('booting');
    },

    start() {
        if (this.started) return;
        this.started = true;
        audio.unlock();

        DOM.bootPress.classList.add('hidden');

        if (!settings.startupAnimation) {
            audio.play('select');
            setTimeout(() => this.reveal(), 300);
            return;
        }

        setTimeout(() => {
            DOM.bootScreen.classList.add('intro');
            DOM.brand.classList.add('spelling');
            this.centerTitle();
            audio.playStartupSound();
            this.spellTitle();
        }, 350);
        this.timer = setTimeout(() => this.glide(), 350 + TIMINGS.bootIntro);
    },

    /* Bring the title in letter by letter, each on a note of the tune.
       The tune reaches the speakers a moment after it starts, so the pieces
       wait that long too. */
    spellTitle() {
        const ctx = audio.context;
        const lag = ctx ? Math.round(((ctx.outputLatency || 0) + (ctx.baseLatency || 0)) * 1000) : 0;
        DOM.brand.querySelectorAll('.boot-piece').forEach((piece, i) => {
            this.pieceTimers.push(setTimeout(() => piece.classList.add('on'), TIMINGS.introNotes[i] + lag));
        });
    },

    // Show the title big in the middle of the screen. Only a transform: it never leaves its corner.
    centerTitle() {
        const brand = DOM.brand;
        brand.style.transform = 'none';
        const box = brand.getBoundingClientRect();
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
        const size = Math.max(2.2 * rem, Math.min(0.05 * window.innerWidth, 4.4 * rem)); // letter size in the middle
        const scale = size / parseFloat(getComputedStyle(brand).fontSize);
        const dx = window.innerWidth / 2 - (box.left + box.width / 2);
        const dy = window.innerHeight / 2 - (box.top + box.height / 2);
        brand.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
    },

    // Back to a plain title in the corner.
    restTitle() {
        DOM.brand.classList.remove('spelling', 'gliding');
        DOM.brand.removeAttribute('style');
        DOM.brand.querySelectorAll('.boot-piece.on').forEach((piece) => piece.classList.remove('on'));
    },

    /* The tune has finished: the title glides to its corner while the dashboard
       appears behind it. It is the same element all the way, so nothing is swapped
       when it lands. */
    glide() {
        const brand = DOM.brand;
        brand.style.setProperty('--glide', `${TIMINGS.bootGlide}ms cubic-bezier(0.65, 0, 0.35, 1)`);
        brand.classList.add('gliding');
        brand.classList.remove('spelling');
        brand.style.transform = 'none';

        DOM.bootScreen.classList.add('glide');
        audio.play('tilesopen');
        this.finish();

        this.timer = setTimeout(() => {
            DOM.bootScreen.classList.add('fade-out');
            this.timer = setTimeout(() => {
                document.body.classList.remove('booting');
                DOM.bootScreen.classList.remove('intro', 'glide', 'fade-out');
                this.restTitle();
            }, 400);
        }, TIMINGS.bootGlide);
    },

    reveal() {
        DOM.bootScreen.classList.add('fade-out');
        audio.play('tilesopen');
        this.finish();
        setTimeout(() => {
            document.body.classList.remove('booting');
        }, TIMINGS.bootFade);
    },

    finish() {
        state.booting = false;
        achievements.visited();
        document.body.classList.add('entering');
        setTimeout(() => document.body.classList.remove('entering'), 1300);
    },
};

/* ============================================
   Input: keyboard, mouse wheel, touch
   ============================================ */
// Play the edge bump if nothing moved. Not while a key is held down, and not for
// the mouse wheel, which would both repeat it over and over.
function bumpUnless(moved, held = false) {
    if (!moved && !held) audio.play('edgebump');
}

function bindInput() {
    window.addEventListener('keydown', (e) => {
        audio.unlock();
        const key = e.key;
        const isSelect = key === 'Enter' || key === ' ';
        const isBack = key === 'Backspace'; // not Esc: that leaves fullscreen

        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Backspace'].includes(key)) {
            e.preventDefault();
        }

        if (state.booting) {
            // Going in or out of fullscreen (F11, Esc) shouldn't start the site.
            const isFullscreenKey = key === 'Escape' || /^F\d+$/.test(key);
            if (!isFullscreenKey && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) boot.start();
            return;
        }
        if (state.launching) {
            if (isBack && !e.repeat) launcher.cancel();
            return;
        }
        if (state.busy) return;
        if (isSelect && e.repeat) return;

        if (state.page) {
            if (key === 'ArrowUp') bumpUnless(pages.move(-1), e.repeat);
            else if (key === 'ArrowDown') bumpUnless(pages.move(1), e.repeat);
            else if (isSelect) pages.select();
            else if (isBack) pages.close();
            return;
        }

        if (key === 'ArrowLeft') bumpUnless(dashboard.move(-1), e.repeat);
        else if (key === 'ArrowRight') bumpUnless(dashboard.move(1), e.repeat);
        else if (key === 'ArrowUp') bumpUnless(dashboard.goToChannel(state.channel - 1), e.repeat);
        else if (key === 'ArrowDown') bumpUnless(dashboard.goToChannel(state.channel + 1), e.repeat);
        else if (isSelect) dashboard.select();
    });

    window.addEventListener('pointerdown', () => audio.unlock(), { passive: true });

    // Mouse wheel: vertical switches channel, horizontal moves along the row.
    DOM.dashboard.addEventListener('wheel', (e) => {
        if (!dashboard.canInteract()) return;
        const now = Date.now();
        if (now - state.lastWheel < TIMINGS.wheelCooldown) return;
        const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
        const delta = horizontal ? e.deltaX : e.deltaY;
        if (Math.abs(delta) < 4) return;
        state.lastWheel = now;
        if (horizontal) dashboard.move(delta > 0 ? 1 : -1);
        else dashboard.goToChannel(state.channel + (delta > 0 ? 1 : -1));
    }, { passive: true });

    // Touch: swipe left/right for tiles, up/down for channels, swipe right on a menu to go back.
    let startX = 0;
    let startY = 0;
    document.addEventListener('touchstart', (e) => {
        startX = e.changedTouches[0].clientX;
        startY = e.changedTouches[0].clientY;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        const horizontal = Math.abs(dx) > Math.abs(dy);
        const distance = horizontal ? Math.abs(dx) : Math.abs(dy);
        if (distance < 50 || state.booting || state.busy) return;
        if (state.launching) {
            if (horizontal && dx > 80) launcher.cancel();
            return;
        }

        if (state.page) {
            if (horizontal && dx > 80) pages.close();
            return;
        }
        bumpUnless(horizontal
            ? dashboard.move(dx < 0 ? 1 : -1)
            : dashboard.goToChannel(state.channel + (dy < 0 ? 1 : -1)));
    }, { passive: true });

    let resizeFrame = 0;
    window.addEventListener('resize', () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => {
            dashboard.layout();
            if (DOM.brand.classList.contains('spelling')) boot.centerTitle();
        });
    });
}

/* ============================================
   Start
   ============================================ */
// If one of the custom icon images can't be loaded, use a Font Awesome icon instead.
function iconFallbacks() {
    const fallbacks = {
        'title-pigeon': ['intro_pigeon.svg', 'fa-dove'],
    };
    Object.entries(fallbacks).forEach(([name, [file, icon]]) => {
        const image = new Image();
        image.onerror = () => {
            // Menus redraw their icons from this data, so change it too
            [...CHANNELS.flatMap((channel) => channel.tiles), ...Object.values(PAGES).flatMap((page) => page.items)]
                .forEach((item) => { if (item.icon === name) item.icon = icon; });
            document.querySelectorAll(`.${name}`).forEach((node) => {
                node.classList.remove(name);
                node.classList.add('fa-solid', icon);
            });
        };
        image.src = `assets/images/${file}`;
    });
}

/* ============================================
   Music player (in the "me <3" card)
   To add a song: put the file in assets/music/ and copy a line below.
   ============================================ */
const SONGS = [
    { title: 'Basics In Behaviour', file: 'assets/music/basics-in-behaviour.mp3' },
];

function musicPlayer() {
    const $ = (id) => document.getElementById(id);
    const card = $('meCard');
    const seek = $('songSeek');
    const volume = $('songVolume');
    const play = $('songPlay');
    const song = new Audio();
    song.preload = 'metadata';
    let index = 0;

    const time = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00');
    const showButton = () => {
        play.firstElementChild.className = `fa-solid ${song.paused ? 'fa-play' : 'fa-pause'}`;
        play.setAttribute('aria-label', song.paused ? 'Play' : 'Pause');
    };
    const start = () => song.play().catch(() => { $('songTitle').textContent = "Couldn't play this song"; });
    const load = (i, playNow) => {
        index = (i + SONGS.length) % SONGS.length; // wraps round at both ends
        song.src = SONGS[index].file;
        $('songTitle').textContent = SONGS[index].title;
        $('songCount').textContent = `${index + 1} / ${SONGS.length}`;
        seek.value = 0;
        $('songNow').textContent = '0:00';
        showButton();
        if (playNow) start();
    };

    play.addEventListener('click', () => (song.paused ? start() : song.pause()));
    $('songPrev').addEventListener('click', () => load(index - 1, !song.paused));
    $('songNext').addEventListener('click', () => load(index + 1, !song.paused));
    song.addEventListener('play', showButton);
    song.addEventListener('pause', showButton);
    song.addEventListener('ended', () => load(index + 1, SONGS.length > 1));
    song.addEventListener('loadedmetadata', () => { $('songLength').textContent = time(song.duration); });
    song.addEventListener('timeupdate', () => {
        $('songNow').textContent = time(song.currentTime);
        if (song.duration) seek.value = (song.currentTime / song.duration) * 1000;
    });
    seek.addEventListener('input', () => {
        if (song.duration) song.currentTime = (seek.value / 1000) * song.duration;
    });
    volume.addEventListener('input', () => { song.volume = volume.value / 100; });
    song.volume = volume.value / 100;

    // Keep the player's keys and swipes from also moving the dashboard.
    ['keydown', 'touchstart', 'touchend'].forEach((type) => {
        card.addEventListener(type, (e) => e.stopPropagation());
    });
    // After a mouse click, give the keyboard back to the dashboard.
    card.addEventListener('pointerup', () => setTimeout(() => {
        if (card.contains(document.activeElement)) document.activeElement.blur();
    }, 0));

    load(0, false);
}

function init() {
    loadSettings();
    achievements.load();

    [
        'dashboard', 'channelList', 'stage', 'nextChannel', 'nextChannelName',
        'dashboardVersion', 'pageHost', 'launchOverlay', 'launchName', 'launchVerb',
        'bootScreen', 'bootPress', 'brand', 'toast', 'toastIcon', 'toastHeading', 'toastName',
    ].forEach((id) => { DOM[id] = document.getElementById(id); });

    // Replace the static hint markup with the shared builder so all hints match.
    const staticHints = DOM.dashboard.querySelector('.button-hints');
    staticHints.replaceWith(buildHints('dashboard'));

    inputMode.init();
    audio.init();
    dashboard.build();
    pages.build();
    applySettings();
    dashboard.layout();
    iconFallbacks();
    bindInput();
    boot.init();
    musicPlayer();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
