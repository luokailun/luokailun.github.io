(() => {
  const buttons = [...document.querySelectorAll('[data-language]')];
  function setLanguage(language) {
    const lang = language === 'zh-CN' ? 'zh-CN' : 'en';
    document.documentElement.lang = lang;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === lang)));
    try { localStorage.setItem('kailun-language', lang); } catch (_) { /* Private browsing may disable storage. */ }
  }
  buttons.forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.language)));
  try { setLanguage(localStorage.getItem('kailun-language')); } catch (_) { setLanguage('en'); }
})();
