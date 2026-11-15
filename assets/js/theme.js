(() => {
  document.documentElement.dataset.theme = 'light';
  try {
    const saved = localStorage.getItem('color-theme');
    if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved;
  } catch (_) { /* Keep the light default when storage is unavailable. */ }
})();
