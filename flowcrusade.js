const views = {
  home: ['Goal entry with a notes panel', 'Enter an assignment and keep notes beside it.'],
  breakdown: ['History essay split into research, drafting and proofreading tasks', 'Break a history essay into research, drafting and proofreading. Any step can be broken down again.'],
  focus: ['Focus mode with a 25-minute timer for outlining social impact', 'Choose one step, such as outlining the social impact, and start a 25-minute session.']
};
const buttons = document.querySelectorAll('[data-view]');
const preview = document.querySelector('#screen');
buttons.forEach(button => button.onclick = () => {
  const key = button.dataset.view;
  buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
  preview.src = 'media/flow-' + key + '.png';
  preview.alt = views[key][0];
  document.querySelector('#tour figcaption').textContent = views[key][1];
});

const el = id => document.getElementById(id);
const durations = [...document.querySelectorAll('[data-sec]')];
const formatTime = seconds => [Math.floor(seconds / 60), seconds % 60]
  .map(n => String(n).padStart(2, '0')).join(':');
let tasks, selected, duration, remaining, total, last;

function tick() {
  if (last !== null) {
    const now = performance.now();
    const elapsed = Math.min(remaining, now - last);
    total += elapsed;
    remaining -= elapsed;
    last = remaining ? now : null;
  }
  el('clock').textContent = formatTime(Math.ceil(remaining / 1000));
  el('total').textContent = formatTime(Math.floor(total / 1000)) + ' focused';
  document.querySelector('.dial').style.setProperty('--remaining', remaining / duration * 100 + '%');
  el('state').textContent = !selected ? (tasks.length ? '✦ All done!' : 'No steps') :
    last !== null ? 'Focusing' : !remaining ? 'Time’s up!' : remaining < duration ? 'Paused' : 'Ready';
  el('start').textContent = last !== null ? 'Pause' : !remaining ? 'Start again' :
    remaining < duration ? 'Resume' : 'Start focus';
}

function selectTask(task, seconds = duration / 1000) {
  if (last != null) tick();
  last = null;
  selected = task;
  remaining = duration = seconds * 1000;
  durations.forEach(button => {
    button.setAttribute('aria-pressed', Number(button.dataset.sec) === seconds);
    button.disabled = !selected;
  });
  el('start').disabled = el('finish').disabled = !selected;
  el('current').textContent = selected?.name || (tasks.length ? 'Goal complete!' : 'Add a step to begin');
  tick();
  renderSteps();
}

function control(text, label, click) {
  const button = document.createElement('button');
  button.textContent = text;
  button.setAttribute('aria-label', label);
  button.onclick = click;
  return button;
}

function renderSteps() {
  const done = tasks.filter(task => task.done).length;
  el('count').textContent = done + ' of ' + tasks.length + ' complete';
  const progress = document.querySelector('#demo progress');
  progress.max = tasks.length || 1;
  progress.value = done;
  el('tasks').replaceChildren();
  tasks.forEach(task => {
    const row = document.createElement('div');
    row.className = 'task' + (selected === task ? ' active' : task.done ? ' done' : '');
    const check = control(task.done ? '✓' : '○', (task.done ? 'Reopen ' : 'Complete ') + task.name, () => {
      task.done = !task.done;
      if (!selected || selected === task) selectTask(tasks.find(t => !t.done));
      else renderSteps();
    });
    const pick = control(task.name, task.name, () => {
      if (task !== selected) {
        task.done = false;
        selectTask(task);
        el('start').focus();
      }
    });
    pick.className = 'pick';
    if (task === selected) pick.setAttribute('aria-current','true');
    const remove = control('×', 'Remove ' + task.name, () => {
      tasks = tasks.filter(t => t !== task);
      if (selected === task) selectTask(tasks.find(t => !t.done));
      else {
        renderSteps();
        if (!selected) selectTask(null);
      }
    });
    row.append(check, pick, remove);
    el('tasks').append(row);
  });
}

el('add').onsubmit = event => {
  event.preventDefault();
  const name = el('step').value.trim();
  if (!name) return;
  const task = {name, done:false};
  tasks.push(task);
  el('step').value = '';
  if (!selected) selectTask(task);
  else renderSteps();
  el('step').focus();
};
durations.forEach(button => button.onclick = () => {
  if (duration !== Number(button.dataset.sec) * 1000) selectTask(selected, Number(button.dataset.sec));
});
el('start').onclick = () => {
  const running = last !== null;
  tick();
  if (!remaining && !running) remaining = duration;
  last = running ? null : performance.now();
  tick();
};
el('finish').onclick = () => {
  selected.done = true;
  selectTask(tasks.find(task => !task.done));
};
function resetDemo() {
  last = null;
  total = 0;
  el('goal').value = el('goal').defaultValue;
  el('step').value = '';
  tasks = ['Find primary sources', 'Outline the social impact', 'Draft the body paragraphs', 'Proofread the essay']
    .map(name => ({name, done:false}));
  selectTask(tasks[0], 15);
}
el('reset').onclick = resetDemo;
resetDemo();
setInterval(() => { if (last !== null) tick(); }, 150);
