import { useEffect, useRef } from "react";

export function useCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const spotRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const spot = spotRef.current;
    if (!dot || !ring || !spot) return;

    let mx = innerWidth / 2,
      my = innerHeight / 2;
    let rx = mx,
      ry = my;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      spot.style.setProperty("--mx", mx + "px");
      spot.style.setProperty("--my", my + "px");
    };

    const tick = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };

    const enter = () => (dot.style.transform += " scale(2)");
    const leave = () =>
      (dot.style.transform = dot.style.transform.replace(" scale(2)", ""));

    const targets = document.querySelectorAll("a, button");
    targets.forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });

    addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);

    return () => {
      removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);

  return { dotRef, ringRef, spotRef };
}
