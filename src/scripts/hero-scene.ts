/**
 * The hero's centrepiece: a slowly turning wireframe shell, drawn with three.js.
 *
 * It is decoration, so it earns its place only if it stays quiet and cheap:
 *   - it loads after the page is idle, so it never delays first paint;
 *   - it renders one frame and stops when the tab is hidden or the hero scrolls away;
 *   - it is skipped entirely for a reader who asks for reduced motion, or where
 *     WebGL is unavailable, leaving the CSS grid in place.
 */
const canvas = document.querySelector<HTMLCanvasElement>("[data-hero-scene]");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// three.js is a 190 KB download. It earns that on a wide screen and a good
// connection; on a phone or a metered link the CSS grid is the hero.
const capable =
  window.matchMedia("(min-width: 900px)").matches &&
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData !== true;

if (canvas && !reduced && capable) {
  const start = () => {
    void (async () => {
      try {
        const THREE = await import("three");
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
        camera.position.set(0, 0, 4.2);

        const accent = 0x34d399;

        // The shell: an icosahedron seen as edges, one step denser than a plain
        // wireframe so it reads as a structure rather than a ball.
        const shell = new THREE.LineSegments(
          new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.45, 1)),
          new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.32 }),
        );
        scene.add(shell);

        // An inner core and two orbits give the shell something to turn against.
        const core = new THREE.LineSegments(
          new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(0.62, 0)),
          new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.5 }),
        );
        scene.add(core);

        const orbits = [1.95, 2.35].map((radius, index) => {
          const points: InstanceType<typeof THREE.Vector3>[] = [];
          for (let step = 0; step <= 96; step += 1) {
            const angle = (step / 96) * Math.PI * 2;
            points.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.28, 0));
          }
          const orbit = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(points),
            new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: index === 0 ? 0.22 : 0.14 }),
          );
          orbit.rotation.x = index === 0 ? 0.42 : -0.35;
          scene.add(orbit);
          return orbit;
        });

        const pointer = { x: 0, y: 0 };
        const target = { x: 0, y: 0 };
        window.addEventListener(
          "pointermove",
          (event) => {
            target.x = (event.clientX / window.innerWidth - 0.5) * 0.6;
            target.y = (event.clientY / window.innerHeight - 0.5) * 0.4;
          },
          { passive: true },
        );

        const resize = () => {
          const { clientWidth: width, clientHeight: height } = canvas;
          if (!width || !height) return;
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
        };
        new ResizeObserver(resize).observe(canvas);
        resize();

        let frame = 0;
        let running = true;
        const clock = new THREE.Clock();

        const draw = () => {
          if (!running) return;
          frame = requestAnimationFrame(draw);
          const elapsed = clock.getElapsedTime();
          pointer.x += (target.x - pointer.x) * 0.045;
          pointer.y += (target.y - pointer.y) * 0.045;

          shell.rotation.y = elapsed * 0.12 + pointer.x;
          shell.rotation.x = pointer.y * 0.8;
          core.rotation.y = -elapsed * 0.22;
          core.rotation.z = elapsed * 0.1;
          orbits.forEach((orbit, index) => {
            orbit.rotation.z = elapsed * (index === 0 ? 0.08 : -0.06);
          });
          camera.position.x = pointer.x * 0.35;
          camera.position.y = -pointer.y * 0.3;
          camera.lookAt(0, 0, 0);

          renderer.render(scene, camera);
        };
        draw();

        const stop = () => {
          running = false;
          cancelAnimationFrame(frame);
        };
        const resume = () => {
          if (running) return;
          running = true;
          clock.start();
          draw();
        };

        document.addEventListener("visibilitychange", () => (document.hidden ? stop() : resume()));
        new IntersectionObserver(
          (entries) => (entries.some((entry) => entry.isIntersecting) ? resume() : stop()),
          { threshold: 0.01 },
        ).observe(canvas);

        window.addEventListener("pagehide", () => {
          stop();
          renderer.dispose();
        });
      } catch {
        // No WebGL, or the chunk failed: the CSS grid carries the hero alone.
      }
    })();
  };

  if ("requestIdleCallback" in window) {
    requestIdleCallback(start, { timeout: 2500 });
  } else {
    setTimeout(start, 1200);
  }
}
