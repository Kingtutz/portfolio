/**
 * Draws the dartboard in the hero, with three camera sight lines crossing
 * at the dart tip. This shows how DartEye combines several cameras.
 *
 * Measurements are a real board's, in millimetres from the centre.
 */
(function () {
  "use strict";

  const svg = document.getElementById("dartboard");
  if (!svg) return;

  const SVG_NS = "http://www.w3.org/2000/svg";

  // Numbers clockwise from the top, as on a real board.
  const NUMBERS = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

  const RADIUS = {
    bull: 6.4,
    outerBull: 16,
    trebleInner: 99,
    trebleOuter: 107,
    doubleInner: 162,
    doubleOuter: 170,
    numbers: 188,
    board: 205,
  };

  // Where the dart landed (in the treble 20) and where each camera sits.
  const TIP = { x: 9, y: -103 };
  const CAMERAS = [
    { name: "A", x: -228, y: -150 },
    { name: "B", x: 222, y: -60 },
    { name: "C", x: -40, y: 232 },
  ];

  /** Creates an SVG element with the given attributes. */
  function el(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    return node;
  }

  /** Point at radius r and angle a (radians, clockwise from 12 o'clock). */
  function polar(r, a) {
    return [r * Math.sin(a), -r * Math.cos(a)];
  }

  /** A ring segment between two radii and two angles. */
  function wedge(r0, r1, a0, a1, className) {
    const [x0, y0] = polar(r1, a0);
    const [x1, y1] = polar(r1, a1);
    const [x2, y2] = polar(r0, a1);
    const [x3, y3] = polar(r0, a0);
    const d =
      `M${x0} ${y0} A${r1} ${r1} 0 0 1 ${x1} ${y1} ` +
      `L${x2} ${y2} A${r0} ${r0} 0 0 0 ${x3} ${y3}Z`;
    return el("path", { d, class: className });
  }

  function drawBoard() {
    svg.appendChild(el("circle", { r: RADIUS.board, class: "board-base" }));

    const step = (Math.PI * 2) / NUMBERS.length;

    NUMBERS.forEach((number, i) => {
      const a0 = (i - 0.5) * step;
      const a1 = (i + 0.5) * step;
      const even = i % 2 === 0;
      const segment = even ? "board-seg-a" : "board-seg-b";
      const ring = even ? "board-ring-a" : "board-ring-b";

      svg.appendChild(wedge(RADIUS.outerBull, RADIUS.trebleInner, a0, a1, segment));
      svg.appendChild(wedge(RADIUS.trebleInner, RADIUS.trebleOuter, a0, a1, ring));
      svg.appendChild(wedge(RADIUS.trebleOuter, RADIUS.doubleInner, a0, a1, segment));
      svg.appendChild(wedge(RADIUS.doubleInner, RADIUS.doubleOuter, a0, a1, ring));

      const [x, y] = polar(RADIUS.numbers, i * step);
      const label = el("text", { x, y: y + 6, "text-anchor": "middle", class: "board-number" });
      label.textContent = number;
      svg.appendChild(label);
    });

    svg.appendChild(el("circle", { r: RADIUS.outerBull, class: "board-ring-b" }));
    svg.appendChild(el("circle", { r: RADIUS.bull, class: "board-ring-a" }));
  }

  function drawCameras() {
    // Lines go in one group so the CSS can stagger their animation.
    const lines = el("g", {});
    for (const cam of CAMERAS) {
      const dx = TIP.x - cam.x;
      const dy = TIP.y - cam.y;
      const length = Math.hypot(dx, dy);
      // Run each line a little past the tip so the crossing is visible.
      const endX = TIP.x + (dx / length) * 30;
      const endY = TIP.y + (dy / length) * 30;
      lines.appendChild(el("line", { class: "cam-line", x1: cam.x, y1: cam.y, x2: endX, y2: endY }));
    }
    svg.appendChild(lines);

    for (const cam of CAMERAS) {
      svg.appendChild(el("circle", { class: "cam-dot", cx: cam.x, cy: cam.y, r: 7 }));
      const onLeft = cam.x < 0;
      const label = el("text", {
        class: "cam-label",
        x: cam.x + (onLeft ? 12 : -12),
        y: cam.y + (cam.y > 0 ? -12 : 22),
        "text-anchor": onLeft ? "start" : "end",
      });
      label.textContent = `cam ${cam.name}`;
      svg.appendChild(label);
    }

    svg.appendChild(el("circle", { class: "dart-tip", cx: TIP.x, cy: TIP.y, r: 7 }));
  }

  drawBoard();
  drawCameras();
})();
