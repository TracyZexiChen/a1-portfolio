const focusSlider = document.querySelector('#focus-slider');
if (focusSlider) {
  const updateFocus = () => {
    document.querySelector('.soft').style.filter = `blur(${8 * (focusSlider.value / 100) ** 2}px)`;
  };
  focusSlider.addEventListener('input', updateFocus);
  updateFocus();
}
const gazeButtons = document.querySelectorAll('[data-view]');
gazeButtons.forEach(button => button.onclick = () => {
  gazeButtons.forEach(item => item.setAttribute('aria-pressed', item === button));
  document.querySelectorAll('.scene g').forEach(group => {
    group.style.display = group.id === button.dataset.view ? '' : 'none';
  });
});
