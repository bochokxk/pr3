
const player = { name: 'Pikachu', maxHp: 100, hp: 100, nameEl: 'name-character', textEl: 'health-character', barEl: 'progressbar-character' };
const enemy1 = { name: 'Charmander', maxHp: 100, hp: 100, nameEl: 'name-enemy', textEl: 'health-enemy', barEl: 'progressbar-enemy' };
const enemy2 = { name: 'Bulbasaur', maxHp: 100, hp: 100, nameEl: 'name-enemy2', textEl: 'health-enemy2', barEl: 'progressbar-enemy2' };

function el(id) { return document.getElementById(id); }


function updateUI(f) {
    const nameElem = el(f.nameEl);
    const textElem = el(f.textEl);
    const barElem = el(f.barEl);
    if (nameElem) nameElem.textContent = f.name;
    if (textElem) textElem.textContent = f.hp + ' / ' + f.maxHp;
    if (barElem) {
        const pct = Math.round((f.hp / f.maxHp) * 100);
        barElem.style.width = pct + '%';
  
        barElem.classList.remove('low', 'critical');
        if (pct <= 25) barElem.classList.add('critical');
        else if (pct <= 50) barElem.classList.add('low');
    }
}


function random(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function attack(attackerName, target, minDmg, maxDmg) {
    const dmg = random(minDmg, maxDmg);
    target.hp = Math.max(0, target.hp - dmg);
    updateUI(target);
    console.log(attackerName + ' -> ' + target.name + ' : -' + dmg);
}


document.addEventListener('DOMContentLoaded', () => {
    updateUI(player);
    updateUI(enemy1);
    updateUI(enemy2);


    const btnKick = el('btn-kick');
    if (btnKick) btnKick.addEventListener('click', () => attack(player.name, enemy1, 8, 14));

2
    const btnSpecial = el('btn-special');
    if (btnSpecial) btnSpecial.addEventListener('click', () => attack(player.name, enemy2, 15, 25));

    const btnBattle = el('btn-battle');
    if (btnBattle) btnBattle.addEventListener('click', () => {
        const d1 = random(5, 20);
        const d2 = random(5, 20);
        enemy1.hp = Math.max(0, enemy1.hp - d1);
        enemy2.hp = Math.max(0, enemy2.hp - d2);
        updateUI(enemy1);
        updateUI(enemy2);
        console.log('Battle: ' + enemy1.name + ' -' + d1 + ', ' + enemy2.name + ' -' + d2);
    });
});
