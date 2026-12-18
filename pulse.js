const reviews = {
  missed: ['1.60 s', 'The detector missed a peak, so two intervals appear as one.'],
  fixed: ['0.80 s × 2', 'Adding the missing marker splits the interval in two.'],
  excluded: ['Excluded', 'If the signal is too noisy, I exclude intervals that cross this section.']
};
const choices = document.querySelectorAll('[data-mode]');
choices.forEach(button => button.addEventListener('click', () => {
  const mode = button.dataset.mode;
  document.querySelector('.monitor').dataset.state = mode;
  choices.forEach(choice => choice.setAttribute('aria-pressed', choice === button));
  document.querySelector('#interval').textContent = reviews[mode][0];
  document.querySelector('#explanation').textContent = reviews[mode][1];
}));
