/* The dream becomes reality. Scroll drives one of the firm's real kitchens from drawing to handover:
   the blueprint lines (traced from the photo) draw in one after another, a plaster sweep with a spirit level reveals
   the room in raw grey, the pendant lights switch on and colour floods in, the drawing lifts away, and the job is
   stamped as handed over. The phase list on the side follows along. */
(() => {
  const hero = document.querySelector("[data-hero]");
  const plan = hero && hero.querySelector("[data-plan]");
  if (!plan) return;
  const stage = hero.querySelector(".hero__stage");
  const paths = [...plan.querySelectorAll("path")].map((el) => ({ el, s: +el.style.getPropertyValue("--s") }));
  const phases = [...hero.querySelectorAll("[data-phases] li")];
  const AT = [0, 0.36, 0.5, 0.64, 0.84];
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ramp = (p, a, b) => clamp((p - a) / (b - a));
  const ease = (t) => t * t * (3 - 2 * t);
  let last = -1;

  function update(p) {
    if (Math.abs(p - last) < 0.0005) return;
    last = p;
    for (const { el, s } of paths) el.style.strokeDashoffset = (1 - ease(ramp(p, 0.02 + s * 0.9, 0.1 + s * 0.9))).toFixed(4);
    const st = stage.style;
    st.setProperty("--p", p.toFixed(4));
    st.setProperty("--tags", ease(ramp(p, 0.28, 0.34)).toFixed(3));
    st.setProperty("--fill", ease(ramp(p, 0.36, 0.6)).toFixed(4));
    st.setProperty("--glow", ease(ramp(p, 0.64, 0.72)).toFixed(3));
    st.setProperty("--color", ease(ramp(p, 0.66, 0.8)).toFixed(3));
    st.setProperty("--lift", ease(ramp(p, 0.74, 0.84)).toFixed(3));
    st.setProperty("--stamp", ease(ramp(p, 0.84, 0.9)).toFixed(3));
    let now = 0;
    AT.forEach((a, i) => { if (p >= a) now = i; });
    phases.forEach((li, i) => { li.classList.toggle("is-now", i === now); li.classList.toggle("is-done", i < now || (i === now && p > 0.93)); });
  }
  window.HERO = { update };
  update(0);
})();
