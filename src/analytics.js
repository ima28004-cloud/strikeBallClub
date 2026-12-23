export function getAnalyticsCounter() {
  const counter = document
    .querySelector('meta[name="yandex-metrika-id"]')
    ?.content.trim();
  return /^[1-9][0-9]*$/.test(counter) && /^https?:$/.test(location.protocol)
    ? Number(counter)
    : null;
}

let script;
let initialized = false;

export function setAnalyticsEnabled(counter, enabled) {
  if (!counter) return;
  window[`disableYaCounter${counter}`] = !enabled;

  if (!enabled) {
    if (initialized) window.ym(counter, "destruct");
    else if (script && !script.dataset.loaded) {
      script.remove();
      script = undefined;
    }
    initialized = false;
    return;
  }
  if (initialized) return;

  const initialize = () => {
    if (window[`disableYaCounter${counter}`]) return;
    window.ym(counter, "init", {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: false,
      disableYtm: true,
    });
    initialized = true;
  };
  if (script) {
    if (script.dataset.loaded) initialize();
    return;
  }

  window.ym =
    window.ym ||
    function () {
      (window.ym.a = window.ym.a || []).push(arguments);
    };
  window.ym.l = Date.now();
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://mc.yandex.ru/metrika/tag.js";
  tag.addEventListener("load", () => {
    if (script !== tag) return;
    tag.dataset.loaded = "true";
    initialize();
  });
  tag.addEventListener("error", () => {
    if (script !== tag) return;
    tag.remove();
    script = undefined;
  });
  script = tag;
  document.head.append(tag);
}
