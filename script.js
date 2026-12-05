
const toggle = document.getElementById('theme');
let theme = 'light';
let paused = false;

try {
    theme = localStorage.getItem('yenos-theme') === 'dark'
        ? 'dark' : 'light';
    paused = localStorage.getItem('yenelune-motion') === 'paused';
} catch(e) {}

const sky = document.createElement('div');
sky.className = 'celestial-sky';
sky.setAttribute('aria-hidden', 'true');

const day = document.createElement('div');
day.className = 'day-sky';

const night = document.createElement('div');
night.className = 'night-sky';

for (let i = 0; i < 4; i++) {
    const cloud = document.createElement('div');
    cloud.className = 'cloud';
    cloud.style.left = `${(i * 31) % 100 - 20}%`;
    cloud.style.top = `${i * 25 + 8}%`;
    cloud.style.animationDelay = `${-i * 6}s`;
    day.appendChild(cloud);
}

for (let i = 0; i < 140; i++) {
    const star = document.createElement('span');
    star.className = 'star';
    const size = i % 7 === 0 ? 2.5 : 1.2;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${((i * 73.71 + 13) % 100)}%`;
    star.style.top = `${((i * 43.29 + 7) % 100)}%`;
    star.style.animationDelay = `${-(i % 12) * .37}s`;
    night.appendChild(star);
}

for (let i = 0; i < 3; i++) {
    const meteor = document.createElement('span');
    meteor.className = 'meteor';
    meteor.style.left = `${15 + i * 26}%`;
    meteor.style.top = `${35 + i * 19}%`;
    meteor.style.animationDelay = `${-i * 4}s`;
    night.appendChild(meteor);
}

sky.append(day, night);
document.body.prepend(sky);

const motion = document.createElement('button');
motion.id = 'motion';
motion.type = 'button';

const controls = document.createElement('div');
controls.className = 'theme-controls';
toggle.before(controls);
controls.append(toggle, motion);

function apply() {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.motion =
        paused ? 'paused' : 'running';

    toggle.textContent = theme === 'dark'
        ? '☀ Daylight' : '☾ Moonlight';

    toggle.setAttribute(
        'aria-pressed', String(theme === 'dark')
    );

    motion.textContent = paused
        ? 'Resume effects' : 'Pause effects';

    motion.setAttribute(
        'aria-pressed', String(paused)
    );
}

toggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    apply();
    try {
        localStorage.setItem('yenos-theme', theme);
    } catch(e) {}
});

motion.addEventListener('click', () => {
    paused = !paused;
    apply();
    try {
        localStorage.setItem(
            'yenelune-motion',
            paused ? 'paused' : 'running'
        );
    } catch(e) {}
});

apply();
