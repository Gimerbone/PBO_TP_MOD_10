const tabs = document.querySelectorAll('.tabs__tab');
const panels = document.querySelectorAll('.tabs__panel');

tabs.forEach(tab => {
tab.addEventListener('click', () => {
  tabs.forEach(t => t.classList.remove('tabs__tab--active'));
  panels.forEach(p => p.classList.remove('tabs__panel--active'));

  tab.classList.add('tabs__tab--active');
  document.getElementById(tab.dataset.tab).classList.add('tabs__panel--active');
});
});

// ─── Box generator ───
const grid = document.getElementById('box-grid');
const input = document.getElementById('box-count');
const btn = document.getElementById('generate-btn');

function generateBoxes() {
  const count = Math.max(1, Math.min(100, parseInt(input.value) || 0));
  grid.innerHTML = '';
  for (let i = 1; i <= count; i++) {
    const box = document.createElement('div');
    box.className = 'sq-box';
    box.textContent = i;
    grid.appendChild(box);
  }
}

btn.addEventListener('click', generateBoxes);
input.addEventListener('keydown', e => { if (e.key === 'Enter') generateBoxes(); });

generateBoxes(); // render default on load
