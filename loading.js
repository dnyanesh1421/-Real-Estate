(() => {
  const loader = document.getElementById("page-loader");
  if (!loader) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const startedAt = Date.now();
  let finished = false;
  let completionTimer;
  const fallbackTimer = window.setTimeout(finishLoading, 1800);

  function finishLoading() {
    if (finished) return;
    finished = true;
    window.clearTimeout(fallbackTimer);
    window.clearTimeout(completionTimer);
    loader.classList.add("is-hidden");
    document.documentElement.classList.remove("page-loading");
    document.documentElement.classList.add("page-loaded");
    window.setTimeout(() => loader.remove(), 420);
  }

  function pageLoaded() {
    const remaining = Math.max(0, 380 - (Date.now() - startedAt));
    completionTimer = window.setTimeout(finishLoading, remaining);
  }

  loader.hidden = false;
  document.documentElement.classList.add("page-loading");
  window.addEventListener("load", pageLoaded, {once:true});
  if (document.readyState === "complete") pageLoaded();
})();
