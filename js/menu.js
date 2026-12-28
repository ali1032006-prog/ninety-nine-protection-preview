// The top menu: away while reading down, back on the way up.
const top_ = document.querySelector(".top"), root = document.documentElement;

if (top_) {
  let height = top_.offsetHeight, last = scrollY;
  let hold = performance.now() + 600; // a jump (link, reload, back) keeps the menu in view until it settles

  const jump = () => { hold = performance.now() + 600; top_.classList.remove("away"); };
  const free = () => { hold = 0; };

  new ResizeObserver(() => {
    height = top_.offsetHeight;
    root.style.setProperty("--menu", height + "px");
  }).observe(top_);

  addEventListener("scroll", () => {
    const now = performance.now(), y = Math.min(Math.max(scrollY, 0), root.scrollHeight - innerHeight); // no rubber band
    if (now < hold) { hold = Math.max(hold, now + 150); last = y; return; }
    if (y <= height) top_.classList.remove("away");
    else if (Math.abs(y - last) < 6) return;
    else top_.classList.toggle("away", y > last);
    last = y;
  }, { passive: true });

  addEventListener("click", (e) => {
    const a = e.target.closest?.('a[href*="#"]');
    if (a && a.pathname === location.pathname) jump();
  });
  addEventListener("hashchange", jump);
  addEventListener("popstate", jump);
  for (const type of ["wheel", "touchmove"]) addEventListener(type, free, { passive: true });
}
