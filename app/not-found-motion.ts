interface DustDot {
  angle: number;
  offset: number;
  size: number;
  brightness: number;
}

interface DustRing {
  radius: number;
  speed: number;
  dots: DustDot[];
}

export function startNotFoundMotion(scene: HTMLDivElement) {
  const eye = scene.querySelector<HTMLButtonElement>(".zero");
  const pupil = scene.querySelector<SVGGElement>("[data-pupil]");
  const statue = scene.querySelector<HTMLImageElement>(".statue");
  const canvas = scene.querySelector<HTMLCanvasElement>("[data-dust]");
  const home = scene.querySelector<HTMLAnchorElement>(".back-home");
  const cursor = scene.querySelector<HTMLDivElement>(".cursor");
  const cursorDot = scene.querySelector<HTMLDivElement>(".cursor-dot");
  if (!eye || !pupil || !statue || !canvas || !home || !cursor || !cursorDot) return;

  const context = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const controller = new AbortController();
  const { signal } = controller;
  const rings: DustRing[] = [];
  let width = 0;
  let height = 0;
  let maxRadius = 0;
  let centerX = 0;
  let centerY = 0;
  let pointerX = -9999;
  let pointerY = -9999;
  let lastMove = -Infinity;
  let pupilX = 0;
  let pupilY = 0;
  let parallaxX = 0;
  let parallaxY = 0;
  let cursorX = -100;
  let cursorY = -100;
  let buttonX = 0;
  let buttonY = 0;
  let frameId = 0;
  let blinkTimer = 0;
  let nextBlink = performance.now() + 2600 + Math.random() * 3000;

  function drawDust(time: number) {
    if (!context) return;
    context.clearRect(0, 0, width, height);
    const originX = centerX + parallaxX * 14;
    const originY = centerY + parallaxY * 10;
    const reachSquared = 130 ** 2;

    for (const ring of rings) {
      const fade = Math.max(0, 1 - ring.radius / maxRadius);
      for (const dot of ring.dots) {
        const angle = dot.angle + time * ring.speed * .001 * 6.283 * .2;
        const radius = ring.radius + dot.offset + Math.sin(time * .0006 + dot.brightness * 9) * 2.5;
        let x = originX + Math.cos(angle) * radius;
        let y = originY + Math.sin(angle) * radius;
        const dx = x - pointerX;
        const dy = y - pointerY;
        const distanceSquared = dx * dx + dy * dy;
        const nearPointer = distanceSquared < reachSquared;

        if (nearPointer) {
          const shift = (1 - distanceSquared / reachSquared) ** 2 * 46;
          const distance = Math.sqrt(distanceSquared) || 1;
          x += dx / distance * shift;
          y += dy / distance * shift;
        }

        context.globalAlpha = (.2 + .5 * dot.brightness) * (.35 + .65 * fade) * (nearPointer ? 1.6 : 1);
        context.fillStyle = dot.brightness > .82 ? "#ff8a4d" : "#dcdbd6";
        context.fillRect(x, y, dot.size, dot.size);
      }
    }

    context.globalAlpha = 1;
  }

  const resize = () => {
    if (signal.aborted) return;
    width = window.innerWidth;
    height = window.innerHeight;
    maxRadius = Math.hypot(width, height) * .62;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    context?.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bounds = eye.getBoundingClientRect();
    centerX = bounds.left + bounds.width / 2;
    centerY = bounds.top + bounds.height / 2;
    rings.length = 0;
    const gap = Math.max(34, Math.min(width, height) / 15);
    for (let radius = gap * 1.7, index = 0; radius < maxRadius; radius += gap * (1 + index * .04), index++) {
      const count = Math.round(radius * 6.283 / (10 + index * .6));
      const speed = (.05 + .02 * (index % 4)) * (index % 2 ? -1 : 1);
      const dots = Array.from({ length: count }, () => ({
        angle: Math.random() * 6.283,
        offset: Math.random() * 6 - 3,
        size: Math.random() * 1.1 + .5,
        brightness: Math.random(),
      }));
      rings.push({ radius, speed, dots });
    }
    if (reducedMotion) drawDust(0);
  };

  const blink = () => {
    eye.classList.add("blink");
    window.clearTimeout(blinkTimer);
    blinkTimer = window.setTimeout(() => eye.classList.remove("blink"), 150);
  };

  const frame = (time: number) => {
    const idle = time - lastMove > 2200;
    const dx = pointerX - centerX;
    const dy = pointerY - centerY;
    const reach = Math.min(1, Math.hypot(dx, dy) / (Math.min(width, height) * .45));
    const targetX = idle ? Math.sin(time * .0007) * .9 : dx / (width * .5) * reach;
    const targetY = idle ? Math.sin(time * .0011 + 1) * .55 : dy / (height * .5) * reach;
    pupilX += (targetX - pupilX) * .09;
    pupilY += (targetY - pupilY) * .09;
    pupil.setAttribute("transform", `translate(${(pupilX * 14).toFixed(2)} ${(pupilY * 38).toFixed(2)})`);

    parallaxX += ((pointerX > -999 ? pointerX / width * 2 - 1 : 0) - parallaxX) * .05;
    parallaxY += ((pointerY > -999 ? pointerY / height * 2 - 1 : 0) - parallaxY) * .05;
    statue.style.transform = `translate(${(-16 * parallaxX).toFixed(1)}px,${(-10 * parallaxY).toFixed(1)}px)`;
    if (time > nextBlink) {
      blink();
      nextBlink = time + 2600 + Math.random() * 4200;
    }

    cursorX += (pointerX - cursorX) * .22;
    cursorY += (pointerY - cursorY) * .22;
    cursor.style.transform = `translate(${cursorX}px,${cursorY}px)`;
    cursorDot.style.transform = `translate(${pointerX}px,${pointerY}px)`;

    const linkBounds = home.getBoundingClientRect();
    const towardX = pointerX - (linkBounds.left + linkBounds.width / 2);
    const towardY = pointerY - (linkBounds.top + linkBounds.height / 2);
    const pull = Math.max(0, 1 - Math.hypot(towardX, towardY) / 150) * .35;
    buttonX += (towardX * pull - buttonX) * .2;
    buttonY += (towardY * pull - buttonY) * .2;
    home.style.setProperty("--mx", `${buttonX.toFixed(1)}px`);
    home.style.setProperty("--my", `${buttonY.toFixed(1)}px`);

    drawDust(time);
    frameId = window.requestAnimationFrame(frame);
  };

  eye.addEventListener("click", () => {
    eye.classList.remove("ping");
    void eye.offsetWidth;
    eye.classList.add("ping");
    blink();
  }, { signal });
  window.addEventListener("resize", resize, { signal });
  document.fonts.ready.then(resize);
  resize();

  if (!reducedMotion) {
    scene.classList.add("motion");
    scene.addEventListener("pointermove", (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      lastMove = performance.now();
    }, { signal, passive: true });
    scene.addEventListener("pointerleave", () => {
      pointerX = pointerY = -9999;
      lastMove = -Infinity;
    }, { signal });
    for (const target of [home, eye]) {
      target.addEventListener("pointerenter", () => cursor.classList.add("big"), { signal });
      target.addEventListener("pointerleave", () => cursor.classList.remove("big"), { signal });
    }

    const syncVisibility = () => {
      window.cancelAnimationFrame(frameId);
      if (!document.hidden) frameId = window.requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", syncVisibility, { signal });
    syncVisibility();
  }

  return () => {
    controller.abort();
    window.cancelAnimationFrame(frameId);
    window.clearTimeout(blinkTimer);
    scene.classList.remove("motion");
    eye.classList.remove("blink", "ping");
  };
}
