/**
 * Page motion, deliberately spare: each section after the hero rises slightly as
 * it enters the viewport. The hidden state is applied by this script, so the page
 * is complete without JavaScript, and nothing moves for reduced-motion readers.
 */
import { inView } from "motion";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduced) {
  document.documentElement.classList.add("motion-on");
  document.querySelectorAll<HTMLElement>("main > section:not(:first-child), [data-reveal]").forEach((element) => {
    element.classList.add("reveal");
    inView(element, () => element.classList.add("in"), { margin: "0px 0px -10% 0px" });
  });
}
