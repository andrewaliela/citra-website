/**
 * The hero's centrepiece: a slowly turning wireframe shell, drawn with three.js.
 *
 * It is decoration, so it earns its place only if it stays quiet and cheap:
 *   - it loads after the page is idle, so it never delays first paint;
 *   - it renders at an adaptive quality on phones (no desktop width gate):
 *     lower geometry detail, no MSAA, capped pixel ratio and a 30 fps cap;
 *   - it renders one frame and stops when the tab is hidden or the hero scrolls away;
 *   - it recovers from WebGL context loss without leaving a stuck frame;
 *   - it is skipped entirely for a reader who asks for reduced motion, saves
 *     data, or where WebGL is unavailable, leaving the CSS grid in place.
 */
const canvas = document.querySelector<HTMLCanvasElement>("[data-hero-scene]");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
const touchDevice = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768;

if (canvas && !reduced && !saveData) {
  const start = () => {
    void (async () => {
      try {
        const THREE = await import("three");

        const shellDetail = touchDevice ? 0 : 1;
        const orbitSteps = touchDevice ? 48 : 96;
        const minFrameMs = touchDevice ? 1000 / 30 : 0;

        const pointer = { x: 0, y: 0 };
        const target = { x: 0, y: 0 };

        const updatePointer = (clientX: number, clientY: number) => {
          target.x = (clientX / window.innerWidth - 0.5) * 0.6;
          target.y = (clientY / window.innerHeight - 0.5) * 0.4;
        };
        const onPointerMove = (event: PointerEvent) => {
          // Touch drags use the pointer stream when available; touchmove below
          // covers older mobile engines that do not dispatch pointer events.
          updatePointer(event.clientX, event.clientY);
        };
        const onTouchMove = (event: TouchEvent) => {
          const point = event.touches[0];
          if (point) updatePointer(point.clientX, point.clientY);
        };
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("touchmove", onTouchMove, { passive: true });

        let cleanupScene: (() => void) | null = null;
        let disposed = false;

        const buildScene = () => {
          cleanupScene?.();
          cleanupScene = null;
          if (disposed || !canvas) return;

          const renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: !touchDevice,
            powerPreference: "low-power",
          });
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, touchDevice ? 1.5 : 2));

          const scene = new THREE.Scene();
          const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
          camera.position.set(0, 0, 4.2);

          const accent = 0x34d399;

          // The shell: an icosahedron seen as edges, one step denser than a
          // plain wireframe on desktop and lighter on touch devices.
          const shell = new THREE.LineSegments(
            new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.45, shellDetail)),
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
            for (let step = 0; step <= orbitSteps; step += 1) {
              const angle = (step / orbitSteps) * Math.PI * 2;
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

          const resize = () => {
            if (!canvas) return;
            const { clientWidth: width, clientHeight: height } = canvas;
            if (!width || !height) return;
            renderer.setSize(width, height, false);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
          };
          const resizeObserver = new ResizeObserver(resize);
          resizeObserver.observe(canvas);
          resize();

          let frame = 0;
          let running = true;
          let lastFrame = 0;
          const clock = new THREE.Clock();

          const draw = (now = performance.now()) => {
            if (!running) return;
            frame = requestAnimationFrame(draw);
            // Mobile devices render at a capped frame rate so the scene stays
            // decorative rather than competing with touch scrolling or video.
            if (minFrameMs && now - lastFrame < minFrameMs) return;
            lastFrame = now;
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

          const stop = () => {
            if (!running) return;
            running = false;
            cancelAnimationFrame(frame);
            if (canvas) canvas.dataset.heroScene = "paused";
          };
          const resume = () => {
            if (running) return;
            running = true;
            clock.start();
            if (canvas) canvas.dataset.heroScene = "running";
            draw();
          };
          const onVisibility = () => (document.hidden ? stop() : resume());
          document.addEventListener("visibilitychange", onVisibility);
          const intersection = new IntersectionObserver(
            (entries) => (entries.some((entry) => entry.isIntersecting) ? resume() : stop()),
            { threshold: 0.01 },
          );
          intersection.observe(canvas);

          canvas.dataset.heroScene = "running";
          canvas.dataset.heroQuality = touchDevice ? "adaptive" : "full";
          draw();

          cleanupScene = () => {
            running = false;
            cancelAnimationFrame(frame);
            document.removeEventListener("visibilitychange", onVisibility);
            intersection.disconnect();
            resizeObserver.disconnect();
            renderer.dispose();
            if (canvas && canvas.dataset.heroScene === "running") canvas.dataset.heroScene = "stopped";
          };
        };

        canvas.addEventListener("webglcontextlost", (event) => {
          event.preventDefault();
          cleanupScene?.();
          cleanupScene = null;
          canvas.dataset.heroScene = "context-lost";
        });
        canvas.addEventListener("webglcontextrestored", () => {
          if (!disposed) buildScene();
        });

        window.addEventListener("pagehide", () => {
          disposed = true;
          cleanupScene?.();
          cleanupScene = null;
          rendererCleanup();
        });

        const rendererCleanup = () => {
          window.removeEventListener("pointermove", onPointerMove);
          window.removeEventListener("touchmove", onTouchMove);
        };

        buildScene();
      } catch {
        // No WebGL, or the chunk failed: the CSS grid carries the hero alone.
        if (canvas) canvas.dataset.heroScene = "unavailable";
      }
    })();
  };

  if ("requestIdleCallback" in window) {
    requestIdleCallback(start, { timeout: 2500 });
  } else {
    setTimeout(start, 1200);
  }
}
