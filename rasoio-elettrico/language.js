const query = new URLSearchParams(location.search).get("lang");
const language = ["it", "en"].includes(query) ? query : navigator.language.startsWith("it") ? "it" : "en";
document.documentElement.lang = language;
document.querySelectorAll("main [lang], footer [lang]").forEach((section) => {
  section.hidden = section.lang !== language;
});
document.querySelectorAll("[data-language]").forEach((link) => {
  if (link.dataset.language === language) link.setAttribute("aria-current", "true");
});