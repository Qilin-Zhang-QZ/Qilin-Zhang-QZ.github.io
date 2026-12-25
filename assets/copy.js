document.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-copy]');
  if (!button) return;
  const source = document.getElementById(button.dataset.copy);
  const text = source.textContent.trim();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(source);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    if (!document.execCommand('copy')) return;
    selection.removeAllRanges();
  }
  const label = button.dataset.label || (button.dataset.label = button.textContent);
  button.textContent = button.dataset.done;
  setTimeout(() => { button.textContent = label; }, 1600);
});
