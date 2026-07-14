document.getElementById('copy-button').addEventListener('click', () => {
  const colorCode = document.getElementById("color-code").textContent;
  navigator.clipboard.writeText(colorCode);
});