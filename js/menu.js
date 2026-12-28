const top_ = document.querySelector(".top"), root = document.documentElement;

if (top_) {
  let height = top_.offsetHeight, last = scrollY;
  const minHoldMs = 1000, scrollGapMs = "onscrollend" in window ? 3000 : 400;
  let jumpedAt = performance.now(), holdUntil = jumpedAt + minHoldMs;

  const showAndHold = () => { jumpedAt = performance.now(); holdUntil = jumpedAt + minHoldMs; top_.classList.remove("away"); };
  const endHold = () => { holdUntil = 0; };

  new ResizeObserver(() => {
    height = top_.offsetHeight;
    root.style.setProperty("--menu", height + "px");
  }).observe(top_);

  addEventListener("scroll", () => {
    const now = performance.now(), y = Math.min(Math.max(scrollY, 0), root.scrollHeight - innerHeight); // no rubber band
    if (now < holdUntil) { holdUntil = Math.max(holdUntil, now + scrollGapMs); last = y; return; }
    if (y <= height) top_.classList.remove("away");
    else if (Math.abs(y - last) < 6) return;
    else top_.classList.toggle("away", y > last);
    last = y;
  }, { passive: true });
  addEventListener("scrollend", () => { holdUntil = Math.min(holdUntil, Math.max(jumpedAt + minHoldMs, performance.now() + 100)); });

  addEventListener("click", (e) => {
    const a = e.target.closest?.('a[href*="#"]');
    if (a && a.pathname === location.pathname) showAndHold();
  });
  addEventListener("hashchange", showAndHold);
  addEventListener("popstate", showAndHold);
  for (const type of ["wheel", "touchmove"]) addEventListener(type, endHold, { passive: true });
}

const chat = document.querySelector("[data-chat]");

if (chat) {
  const shown = new Set();
  const watch = new IntersectionObserver((list) => {
    for (const e of list) e.isIntersecting ? shown.add(e.target) : shown.delete(e.target);
    chat.classList.toggle("aside", shown.size > 0);
  });
  for (const el of document.querySelectorAll("main [data-buy],#film label")) watch.observe(el);
}
