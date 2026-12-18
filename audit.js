// Figure 2, HBN. Values are participant-level paired bootstrap contrasts.
const comparisons = [
  [0.043, 0.003, 0.082, 'The model scored higher with the ADHD map than without it. The confidence interval is above zero.'],
  [0.038, -0.005, 0.083, 'The interval includes zero. We found no clear advantage over random weights.'],
  [0.025, -0.022, 0.067, 'The interval includes zero. We found no clear advantage over shuffled diagnoses.']
];
const buttons = document.querySelectorAll('.baselines button');
const signed = x => (x > 0 ? '+' : '−') + Math.abs(x).toFixed(3);
const position = x => (x + 0.05) / 0.15 * 100;
function compare(index) {
  const [value, low, high, note] = comparisons[index];
  buttons.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  document.querySelector('#estimate').textContent = signed(value);
  document.querySelector('#interval').textContent = '95% CI [' + signed(low) + ', ' + signed(high) + ']';
  document.querySelector('#interpret').textContent = note;
  const line = document.querySelector('#range');
  line.style.left = position(low) + '%';
  line.style.width = (position(high) - position(low)) + '%';
  line.querySelector('b').style.left = (value - low) / (high - low) * 100 + '%';
}
buttons.forEach((button, i) => button.onclick = () => compare(i));
compare(0);
