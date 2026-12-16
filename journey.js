(() => {
  const stops = [...document.querySelectorAll(".timeline-stop")];
  const links = [...document.querySelectorAll(".journey-stops a")];
  const markers = [...document.querySelectorAll(".map-stop")];
  const timeline = document.querySelector(".journey-timeline");
  const track = document.querySelector(".progress-track");
  if (!stops.length || !timeline || !track) return;
  let active = "", scheduled = false;
  function update() {
    scheduled = false;
    const threshold = window.innerHeight * .43;
    let current = stops[0];
    for (const stop of stops) {
      if (stop.getBoundingClientRect().top <= threshold) current = stop;
    }
    const rect = timeline.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (threshold - rect.top) / Math.max(1, rect.height)));
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2 && rect.top < 0) current = stops[stops.length - 1];
    const percent = current === stops[stops.length - 1] ? 100 : Math.round(progress * 100);
    track.style.setProperty("--progress", percent + "%");
    track.setAttribute("aria-valuenow", String(percent));
    if (active === current.dataset.city) return;
    active = current.dataset.city;
    stops.forEach(stop => stop.classList.toggle("active", stop.dataset.city === active));
    markers.forEach(marker => marker.classList.toggle("active", marker.dataset.city === active));
    links.forEach(link => {
      if (link.dataset.city === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }
  window.addEventListener("scroll", schedule, {passive: true});
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);
  window.addEventListener("load", schedule);
  update();
})();
