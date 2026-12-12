/**
 * Page motion, kept deliberate: the hero arrives on load as a CSS animation and
 * each section rises into view with a stagger. The hidden state is set before
 * paint, so the transition actually plays. Reduced motion never gets the class,
 * and the page is complete without JavaScript.
 */
import { inView } from "motion";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduced) {
  const targets = [
    ...document.querySelectorAll<HTMLElement>("main > section:not(:first-child), [data-reveal]"),
  ];
  targets.forEach((element) => element.classList.add("reveal"));

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      targets.forEach((element, index) => {
        element.style.transitionDelay = `${(index % 5) * 55}ms`;
        inView(
          element,
          () => {
            element.classList.add("in");
            element.style.transitionDelay = "";
          },
          { margin: "0px 0px -10% 0px" },
        );
      });
    });
  });
}
