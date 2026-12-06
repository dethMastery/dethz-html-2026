// Footer
(() => {
  const yearElement = document.querySelector("#year");
  const year = new Date().getFullYear();
  yearElement.textContent = year != 2026 ? `2026 - ${year}` : `2026`;
})();
