// The top menu: away while reading down, back on the way up.
const top_ = document.querySelector(".top"), root = document.documentElement;

if (top_) {
  let height = top_.offsetHeight, last = scrollY;
  // a jump (link, reload, back) keeps the menu in view until the browser says the scroll has ended
  const least = 1000, gap = "onscrollend" in window ? 3000 : 400;
  let from = performance.now(), hold = from + least;

  const jump = () => { from = performance.now(); hold = from + least; top_.classList.remove("away"); };
  const free = () => { hold = 0; };

  new ResizeObserver(() => {
    height = top_.offsetHeight;
    root.style.setProperty("--menu", height + "px");
  }).observe(top_);

  addEventListener("scroll", () => {
    const now = performance.now(), y = Math.min(Math.max(scrollY, 0), root.scrollHeight - innerHeight); // no rubber band
    if (now < hold) { hold = Math.max(hold, now + gap); last = y; return; }
    if (y <= height) top_.classList.remove("away");
    else if (Math.abs(y - last) < 6) return;
    else top_.classList.toggle("away", y > last);
    last = y;
  }, { passive: true });
  addEventListener("scrollend", () => { hold = Math.min(hold, Math.max(from + least, performance.now() + 100)); });

  addEventListener("click", (e) => {
    const a = e.target.closest?.('a[href*="#"]');
    if (a && a.pathname === location.pathname) jump();
  });
  addEventListener("hashchange", jump);
  addEventListener("popstate", jump);
  for (const type of ["wheel", "touchmove"]) addEventListener(type, free, { passive: true });
}

// The WhatsApp button steps aside while an order button or a film choice is on screen.
const chat = document.querySelector("[data-chat]");

if (chat) {
  const shown = new Set();
  const watch = new IntersectionObserver((list) => {
    for (const e of list) e.isIntersecting ? shown.add(e.target) : shown.delete(e.target);
    chat.classList.toggle("aside", shown.size > 0);
  });
  for (const el of document.querySelectorAll("main [data-buy],#film label")) watch.observe(el);
}
