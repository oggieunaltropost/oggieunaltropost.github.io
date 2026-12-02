(() => {
  const root = document.documentElement;
  const requested = new URLSearchParams(location.search).get('lang');
  const browser = navigator.language.toLowerCase().split(/[-_]/)[0];
  const language = requested === 'it' || requested === 'en'
    ? requested
    : browser === 'it' ? 'it' : 'en';
  root.lang = language;
  document.addEventListener('DOMContentLoaded', () => {
    document.title = root.dataset[language + 'Title'];
    document.querySelector(`[data-language="${language}"]`)?.setAttribute('aria-current', 'true');
  });
})();
