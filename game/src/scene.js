// Festival painting: one bold silhouette per catalogue object, drawn
// large on a calm three-band backdrop (pale sky, dune, sand) that is
// pixel-identical on both twins, so every visible change is a meddle.
function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
function ring(ctx, x, y, r, stroke, width) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke();
}
function box(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill; ctx.fillRect(x, y, w, h);
}
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3); ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
}
function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke; ctx.lineWidth = width;
  ctx.lineCap = "round"; ctx.stroke();
}
function ell(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
const INK = "#4a2410", CREAM = "#fff6dd", GOLD = "#f2b705";
const PAINTERS = {
  camel(ctx, c, s) {
    ell(ctx, -s * 0.08, s * 0.05, s * 0.78, s * 0.42, c);
    ell(ctx, -s * 0.28, -s * 0.38, s * 0.34, s * 0.3, c); // hump
    box(ctx, -s * 0.52, -s * 0.62, s * 0.5, s * 0.3, "#c21807"); // saddle
    ctx.beginPath(); ctx.moveTo(s * 0.55, -s * 0.1);
    ctx.quadraticCurveTo(s * 0.95, -s * 0.55, s * 0.82, -s * 0.92);
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.3; ctx.lineCap = "round"; ctx.stroke();
    ell(ctx, s * 0.88, -s * 0.95, s * 0.26, s * 0.17, c, -0.4);
    circle(ctx, s * 0.8, -s * 1.0, s * 0.06, INK);
    for (const x of [-0.55, -0.3, 0.32, 0.55])
      line(ctx, x * s, s * 0.35, x * s, s * 0.98, c, s * 0.16);
    line(ctx, -s * 0.85, -s * 0.05, -s * 1.0, s * 0.55, c, s * 0.12);
  },
  tent(ctx, c, s) {
    tri(ctx, -s, s * 0.9, s, s * 0.9, 0, -s * 0.9, c);
    tri(ctx, -s * 0.45, s * 0.9, s * 0.45, s * 0.9, 0, -s * 0.9, CREAM);
    tri(ctx, -s * 0.24, s * 0.9, s * 0.24, s * 0.9, 0, -s * 0.02, INK);
    line(ctx, 0, -s * 0.9, 0, -s * 1.22, INK, s * 0.07);
    tri(ctx, 0, -s * 1.22, s * 0.48, -s * 1.08, 0, -s * 0.94, GOLD);
    for (const x of [-0.72, 0.72]) circle(ctx, x * s, s * 0.55, s * 0.1, GOLD);
  },
  palm(ctx, c, s) {
    ctx.beginPath(); ctx.moveTo(-s * 0.15, s);
    ctx.quadraticCurveTo(s * 0.05, s * 0.1, s * 0.12, -s * 0.55);
    ctx.strokeStyle = "#8b5a2b"; ctx.lineWidth = s * 0.22; ctx.lineCap = "round"; ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (0.05 + i * 0.18);
      ctx.beginPath(); ctx.moveTo(s * 0.12, -s * 0.58);
      ctx.quadraticCurveTo(s * 0.12 + Math.cos(a) * s * 0.85,
        -s * 0.58 - Math.sin(a) * s * 0.62,
        s * 0.12 + Math.cos(a) * s * 1.05,
        -s * 0.58 - Math.sin(a) * s * 0.25 + s * 0.3);
      ctx.strokeStyle = c; ctx.lineWidth = s * 0.15; ctx.stroke();
    }
    circle(ctx, -s * 0.02, -s * 0.42, s * 0.14, "#d98a2b");
    circle(ctx, s * 0.26, -s * 0.4, s * 0.14, "#d98a2b");
  },
  lantern(ctx, c, s) {
    ring(ctx, 0, -s * 0.95, s * 0.16, INK, s * 0.09);
    tri(ctx, -s * 0.42, -s * 0.55, s * 0.42, -s * 0.55, 0, -s * 0.85, INK);
    ctx.beginPath();
    ctx.moveTo(-s * 0.34, -s * 0.55); ctx.lineTo(s * 0.34, -s * 0.55);
    ctx.lineTo(s * 0.5, s * 0.1); ctx.lineTo(s * 0.34, s * 0.72);
    ctx.lineTo(-s * 0.34, s * 0.72); ctx.lineTo(-s * 0.5, s * 0.1);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    ell(ctx, 0, s * 0.08, s * 0.2, s * 0.34, CREAM);
    circle(ctx, 0, s * 0.08, s * 0.11, "#f4841f");
    box(ctx, -s * 0.38, s * 0.72, s * 0.76, s * 0.14, INK);
    for (const a of [-0.8, -0.4, 0.4, 0.8])
      line(ctx, Math.sin(a) * s * 0.62, s * 0.05 - Math.cos(a) * s * 0.3,
        Math.sin(a) * s * 0.92, s * 0.05 - Math.cos(a) * s * 0.5, c, s * 0.07);
  },
  teapot(ctx, c, s) {
    ell(ctx, 0, s * 0.25, s * 0.68, s * 0.52, c);
    tri(ctx, -s * 0.55, s * 0.05, -s * 1.05, -s * 0.55, -s * 0.3, -s * 0.28, c);
    ctx.beginPath(); ctx.arc(s * 0.72, s * 0.1, s * 0.34, -1.2, 1.4);
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.15; ctx.stroke();
    tri(ctx, -s * 0.34, -s * 0.22, s * 0.34, -s * 0.22, 0, -s * 0.62, INK);
    circle(ctx, 0, -s * 0.68, s * 0.12, GOLD);
    box(ctx, -s * 0.45, s * 0.74, s * 0.9, s * 0.13, INK);
    circle(ctx, 0, s * 0.25, s * 0.16, CREAM);
  },
  carpet(ctx, c, s) {
    ctx.beginPath();
    ctx.moveTo(-s, -s * 0.15);
    ctx.quadraticCurveTo(-s * 0.4, -s * 0.75, 0, -s * 0.2);
    ctx.quadraticCurveTo(s * 0.45, s * 0.3, s, -s * 0.3);
    ctx.lineTo(s * 0.88, s * 0.42);
    ctx.quadraticCurveTo(s * 0.4, s * 0.95, 0, s * 0.45);
    ctx.quadraticCurveTo(-s * 0.45, -s * 0.02, -s * 0.88, s * 0.55);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    circle(ctx, 0, s * 0.12, s * 0.22, GOLD);
    for (const dx of [-0.62, -0.31, 0.31, 0.62])
      tri(ctx, dx * s, -s * 0.28, dx * s + s * 0.13, s * 0.02, dx * s, s * 0.32, CREAM),
      tri(ctx, dx * s, -s * 0.28, dx * s - s * 0.13, s * 0.02, dx * s, s * 0.32, GOLD);
    circle(ctx, -s * 0.55, s * 0.08, s * 0.12, CREAM);
    circle(ctx, s * 0.55, s * 0.05, s * 0.12, CREAM);
    for (const x of [-0.95, -0.8, 0.82, 0.97])
      line(ctx, x * s, s * 0.5, x * s, s * 0.82, GOLD, s * 0.07);
  },
  drum(ctx, c, s) {
    ell(ctx, 0, s * 0.15, s * 0.72, s * 0.78, c);
    ell(ctx, 0, s * 0.15, s * 0.5, s * 0.55, CREAM);
    circle(ctx, 0, s * 0.15, s * 0.16, c);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      circle(ctx, Math.cos(a) * s * 0.62, s * 0.15 + Math.sin(a) * s * 0.68, s * 0.07, GOLD);
    }
    line(ctx, -s * 0.2, -s * 0.55, -s * 0.8, -s * 1.08, INK, s * 0.09);
    line(ctx, s * 0.2, -s * 0.55, s * 0.8, -s * 1.08, INK, s * 0.09);
    circle(ctx, -s * 0.84, -s * 1.12, s * 0.13, GOLD);
    circle(ctx, s * 0.84, -s * 1.12, s * 0.13, GOLD);
  },
  peacock(ctx, c, s) {
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.34;
      const x = Math.cos(a) * s * 0.85, y = s * 0.35 + Math.sin(a) * s * 0.95;
      line(ctx, 0, s * 0.4, x, y, c, s * 0.13);
      ell(ctx, x, y, s * 0.16, s * 0.24, "#1d7fd1", a + Math.PI / 2);
      circle(ctx, x, y, s * 0.08, GOLD);
    }
    ell(ctx, 0, s * 0.45, s * 0.34, s * 0.48, c);
    line(ctx, 0, s * 0.1, s * 0.1, -s * 0.55, c, s * 0.2);
    circle(ctx, s * 0.12, -s * 0.68, s * 0.17, c);
    tri(ctx, s * 0.26, -s * 0.72, s * 0.52, -s * 0.62, s * 0.24, -s * 0.54, GOLD);
    circle(ctx, s * 0.16, -s * 0.72, s * 0.05, INK);
  },
  sundisc(ctx, c, s) {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      tri(ctx, Math.cos(a - 0.13) * s * 0.62, Math.sin(a - 0.13) * s * 0.62,
        Math.cos(a + 0.13) * s * 0.62, Math.sin(a + 0.13) * s * 0.62,
        Math.cos(a) * s * 1.02, Math.sin(a) * s * 1.02, c);
    }
    circle(ctx, 0, 0, s * 0.62, c);
    circle(ctx, 0, 0, s * 0.44, GOLD);
    circle(ctx, -s * 0.16, -s * 0.1, s * 0.07, INK);
    circle(ctx, s * 0.16, -s * 0.1, s * 0.07, INK);
    ctx.beginPath(); ctx.arc(0, s * 0.05, s * 0.24, 0.25, Math.PI - 0.25);
    ctx.strokeStyle = INK; ctx.lineWidth = s * 0.07; ctx.stroke();
  },
  arch(ctx, c, s) {
    box(ctx, -s * 0.85, -s * 0.35, s * 0.42, s * 1.3, c);
    box(ctx, s * 0.43, -s * 0.35, s * 0.42, s * 1.3, c);
    ctx.beginPath(); ctx.arc(0, -s * 0.35, s * 0.85, Math.PI, 0);
    ctx.lineTo(s * 0.43, -s * 0.35);
    ctx.arc(0, -s * 0.35, s * 0.43, 0, Math.PI, true);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    ell(ctx, 0, -s * 1.02, s * 0.3, s * 0.22, "#2a9d8f");
    circle(ctx, 0, -s * 1.28, s * 0.1, GOLD);
    for (const x of [-0.64, 0.64]) {
      box(ctx, x * s - s * 0.1, s * 0.05, s * 0.2, s * 0.42, INK);
      circle(ctx, x * s, -s * 0.55, s * 0.11, GOLD);
    }
  },
  fountain(ctx, c, s) {
    for (const dx of [-0.55, -0.28, 0, 0.28, 0.55]) {
      ctx.beginPath(); ctx.moveTo(0, -s * 0.5);
      ctx.quadraticCurveTo(dx * s * 1.5, -s * 1.05, dx * s * 1.7, s * 0.25);
      ctx.strokeStyle = c; ctx.lineWidth = s * 0.1; ctx.stroke();
    }
    circle(ctx, 0, -s * 0.58, s * 0.16, c);
    box(ctx, -s * 0.1, -s * 0.5, s * 0.2, s * 0.85, "#b5651d");
    ctx.beginPath(); ctx.ellipse(0, s * 0.5, s * 0.98, s * 0.36, 0, 0, Math.PI);
    ctx.fillStyle = "#b5651d"; ctx.fill();
    ell(ctx, 0, s * 0.5, s * 0.98, s * 0.2, "#bfe8f7");
  },
  basket(ctx, c, s) {
    ctx.beginPath();
    ctx.moveTo(-s * 0.8, -s * 0.05); ctx.lineTo(s * 0.8, -s * 0.05);
    ctx.lineTo(s * 0.55, s * 0.85); ctx.lineTo(-s * 0.55, s * 0.85);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    for (let i = 0; i < 4; i++)
      line(ctx, -s * 0.72 + i * s * 0.12, s * (0.12 + i * 0.2),
        s * 0.72 - i * s * 0.12, s * (0.12 + i * 0.2), GOLD, s * 0.06);
    for (const [x, y] of [[-0.45, -0.3], [0, -0.45], [0.45, -0.3], [-0.22, -0.12], [0.24, -0.12]])
      ell(ctx, x * s, y * s, s * 0.17, s * 0.24, "#7b2f1d", 0.3);
    ctx.beginPath(); ctx.arc(0, -s * 0.05, s * 0.62, Math.PI, 0);
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.1; ctx.stroke();
  },
  parasol(ctx, c, s) {
    ctx.beginPath(); ctx.arc(0, -s * 0.25, s * 0.98, Math.PI, 0);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    for (const a of [-0.9, -0.45, 0, 0.45, 0.9])
      line(ctx, 0, -s * 0.25, Math.sin(a) * s * 0.98,
        -s * 0.25 - Math.cos(a) * s * 0.98, CREAM, s * 0.06);
    for (let i = 0; i < 5; i++)
      circle(ctx, -s * 0.8 + i * s * 0.4, -s * 0.22, s * 0.09, GOLD);
    line(ctx, 0, -s * 0.25, s * 0.18, s * 0.85, INK, s * 0.1);
    ctx.beginPath(); ctx.arc(s * 0.32, s * 0.85, s * 0.16, 0, Math.PI);
    ctx.strokeStyle = INK; ctx.lineWidth = s * 0.09; ctx.stroke();
    circle(ctx, 0, -s * 1.3, s * 0.1, GOLD);
  },
  elephant(ctx, c, s) {
    ell(ctx, -s * 0.12, s * 0.02, s * 0.78, s * 0.55, c);
    circle(ctx, s * 0.62, -s * 0.28, s * 0.4, c);
    ell(ctx, s * 0.42, -s * 0.22, s * 0.3, s * 0.4, "#e5639e");
    ctx.beginPath(); ctx.moveTo(s * 0.92, -s * 0.1);
    ctx.quadraticCurveTo(s * 1.05, s * 0.45, s * 0.78, s * 0.72);
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.22; ctx.lineCap = "round"; ctx.stroke();
    box(ctx, -s * 0.5, -s * 0.72, s * 0.62, s * 0.34, "#c21807");
    circle(ctx, -s * 0.19, -s * 0.55, s * 0.12, GOLD);
    for (const x of [-0.6, -0.28, 0.3, 0.58])
      box(ctx, x * s - s * 0.11, s * 0.4, s * 0.22, s * 0.58, c);
    circle(ctx, s * 0.72, -s * 0.38, s * 0.06, INK);
  },
  banner(ctx, c, s) {
    line(ctx, -s * 0.55, s * 0.95, -s * 0.55, -s * 1.05, INK, s * 0.1);
    ctx.beginPath();
    ctx.moveTo(-s * 0.55, -s * 1.0);
    ctx.quadraticCurveTo(s * 0.3, -s * 1.15, s * 0.9, -s * 0.78);
    ctx.quadraticCurveTo(s * 0.25, -s * 0.55, -s * 0.55, -s * 0.38);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    circle(ctx, s * 0.18, -s * 0.78, s * 0.2, GOLD);
    circle(ctx, s * 0.3, -s * 0.84, s * 0.17, c);
    circle(ctx, -s * 0.55, -s * 1.14, s * 0.12, GOLD);
    box(ctx, -s * 0.82, s * 0.88, s * 0.54, s * 0.14, INK);
  },
  jar(ctx, c, s) {
    ctx.beginPath();
    ctx.moveTo(-s * 0.3, -s * 0.75); ctx.lineTo(s * 0.3, -s * 0.75);
    ctx.quadraticCurveTo(s * 0.78, -s * 0.25, s * 0.66, s * 0.35);
    ctx.quadraticCurveTo(s * 0.5, s * 0.9, 0, s * 0.92);
    ctx.quadraticCurveTo(-s * 0.5, s * 0.9, -s * 0.66, s * 0.35);
    ctx.quadraticCurveTo(-s * 0.78, -s * 0.25, -s * 0.3, -s * 0.75);
    ctx.closePath(); ctx.fillStyle = c; ctx.fill();
    box(ctx, -s * 0.38, -s * 0.88, s * 0.76, s * 0.16, GOLD);
    ell(ctx, 0, s * 0.15, s * 0.5, s * 0.16, CREAM);
    circle(ctx, 0, s * 0.15, s * 0.11, "#c21807");
    for (const side of [-1, 1]) {
      ctx.beginPath(); ctx.arc(side * s * 0.62, -s * 0.3, s * 0.24,
        side < 0 ? 1.2 : -1.9, side < 0 ? 4.6 : 1.9);
      ctx.strokeStyle = c; ctx.lineWidth = s * 0.12; ctx.stroke();
    }
  },
  lute(ctx, c, s) {
    ell(ctx, -s * 0.25, s * 0.35, s * 0.58, s * 0.66, c, 0.5);
    ell(ctx, -s * 0.25, s * 0.35, s * 0.34, s * 0.4, "#d98a2b", 0.5);
    circle(ctx, -s * 0.25, s * 0.3, s * 0.15, INK);
    line(ctx, s * 0.05, -s * 0.05, s * 0.72, -s * 0.85, "#5a3312", s * 0.2);
    ell(ctx, s * 0.82, -s * 0.95, s * 0.2, s * 0.13, c, -0.8);
    for (const d of [-0.07, 0, 0.07])
      line(ctx, -s * 0.25 + d * s, s * 0.3, s * 0.72 + d * s, -s * 0.85, CREAM, s * 0.03);
  },
  spice(ctx, c, s) {
    for (const [x, col] of [[-0.55, c], [0, "#f2b705"], [0.55, "#7b2fbf"]]) {
      ctx.beginPath();
      ctx.moveTo(x * s - s * 0.34, s * 0.9);
      ctx.quadraticCurveTo(x * s - s * 0.42, s * 0.1, x * s - s * 0.2, -s * 0.18);
      ctx.lineTo(x * s + s * 0.2, -s * 0.18);
      ctx.quadraticCurveTo(x * s + s * 0.42, s * 0.1, x * s + s * 0.34, s * 0.9);
      ctx.closePath(); ctx.fillStyle = "#c9a06b"; ctx.fill();
      tri(ctx, x * s - s * 0.26, -s * 0.16, x * s + s * 0.26, -s * 0.16,
        x * s, -s * 0.62, col);
      box(ctx, x * s - s * 0.24, -s * 0.2, s * 0.48, s * 0.1, INK);
    }
  },
  kite(ctx, c, s) {
    tri(ctx, 0, -s * 1.05, s * 0.72, -s * 0.1, 0, s * 0.55, c);
    tri(ctx, 0, -s * 1.05, -s * 0.72, -s * 0.1, 0, s * 0.55, "#c21807");
    circle(ctx, 0, -s * 0.25, s * 0.16, CREAM);
    ctx.beginPath(); ctx.moveTo(0, s * 0.55);
    ctx.quadraticCurveTo(s * 0.4, s * 0.9, -s * 0.1, s * 1.15);
    ctx.strokeStyle = INK; ctx.lineWidth = s * 0.05; ctx.stroke();
    for (const [x, y] of [[0.18, 0.78], [0.05, 0.98]])
      tri(ctx, x * s - s * 0.14, y * s, x * s + s * 0.14, y * s,
        x * s, y * s + s * 0.18, "#14665a");
  },
  well(ctx, c, s) {
    box(ctx, -s * 0.78, s * 0.15, s * 1.56, s * 0.75, c);
    ell(ctx, 0, s * 0.15, s * 0.78, s * 0.2, "#3d4a57");
    ell(ctx, 0, s * 0.15, s * 0.58, s * 0.13, "#2196c9");
    for (const x of [-0.68, 0.68])
      line(ctx, x * s, s * 0.2, x * s, -s * 0.72, "#8b5a2b", s * 0.14);
    tri(ctx, -s * 0.95, -s * 0.68, s * 0.95, -s * 0.68, 0, -s * 1.18, "#c21807");
    line(ctx, 0, -s * 0.68, 0, -s * 0.18, INK, s * 0.05);
    box(ctx, -s * 0.18, -s * 0.18, s * 0.36, s * 0.3, "#b5651d");
    for (let i = 0; i < 3; i++)
      line(ctx, -s * 0.78, s * (0.4 + i * 0.22), s * 0.78, s * (0.4 + i * 0.22), "#3d4a57", s * 0.05);
  },
  cart(ctx, c, s) {
    box(ctx, -s * 0.9, -s * 0.25, s * 1.65, s * 0.62, c);
    tri(ctx, -s * 0.9, -s * 0.25, s * 0.75, -s * 0.25, -s * 0.08, -s * 0.95, "#e5639e");
    tri(ctx, -s * 0.45, -s * 0.25, s * 0.3, -s * 0.25, -s * 0.08, -s * 0.95, CREAM);
    for (const x of [-0.55, 0.45]) {
      ring(ctx, x * s, s * 0.62, s * 0.32, INK, s * 0.11);
      circle(ctx, x * s, s * 0.62, s * 0.09, GOLD);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI;
        line(ctx, x * s - Math.cos(a) * s * 0.3, s * 0.62 - Math.sin(a) * s * 0.3,
          x * s + Math.cos(a) * s * 0.3, s * 0.62 + Math.sin(a) * s * 0.3, INK, s * 0.05);
      }
    }
    line(ctx, s * 0.75, s * 0.1, s * 1.05, s * 0.45, "#8b5a2b", s * 0.1);
  },
};
// Draw one object, applying its meddle on the second twin. Sparkles
// are the miscounted tell: 3 honest, 6 meddled. Pattern-swapped
// trades the honest stripe sash for a dotted sash.
export function drawObject(ctx, cell, x, y, size, meddled) {
  const obj = cell.object;
  const kind = meddled && cell.meddle ? cell.meddle.id : null;
  if (kind === "spirited") {
    ctx.save();
    ctx.setLineDash([6, 5]);
    ring(ctx, x, y, size * 0.72, "rgba(74,36,16,0.4)", 2.5);
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.translate(x, y);
  if (kind === "mirrored") ctx.scale(-1, 1);
  if (kind === "resized") ctx.scale(1.34, 1.34);
  if (kind === "tilted") ctx.rotate(0.42);
  if (kind === "shifted") ctx.translate(size * 0.62, -size * 0.3);
  const color = kind === "repainted" ? obj.alt : obj.main;
  PAINTERS[obj.id](ctx, color, size);
  // Sash: three honest stripes, or five dots when pattern-swapped.
  if (kind === "patterned") {
    for (let i = 0; i < 5; i++)
      circle(ctx, -size * 0.6 + i * size * 0.3, size * 1.02, size * 0.11, "#c21807");
  } else {
    for (let i = 0; i < 3; i++)
      box(ctx, -size * 0.6 + i * size * 0.45, size * 0.96, size * 0.3, size * 0.13, "#14665a");
  }
  ctx.restore();
  const sparkles = kind === "miscounted" ? 6 : 3;
  for (let i = 0; i < sparkles; i++) {
    const a = -Math.PI / 2 + (i / sparkles) * Math.PI * 2;
    const sx = x + Math.cos(a) * size * 1.18;
    const sy = y + Math.sin(a) * size * 1.18;
    tri(ctx, sx, sy - 5, sx + 4, sy + 4, sx - 4, sy + 4, GOLD);
  }
}
// Identical backdrop for both twins: pale sky, far dune, near sand.
// No backdrop sun: a spirited-away cell must read as truly empty.
export function drawBackdrop(ctx, x, y, w, h) {
  box(ctx, x, y, w, h * 0.4, "#fdeec9");
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.52);
  ctx.quadraticCurveTo(x + w * 0.3, y + h * 0.34, x + w * 0.62, y + h * 0.5);
  ctx.quadraticCurveTo(x + w * 0.85, y + h * 0.6, x + w, y + h * 0.52);
  ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h);
  ctx.closePath(); ctx.fillStyle = "#f6d488"; ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.74);
  ctx.quadraticCurveTo(x + w * 0.4, y + h * 0.62, x + w, y + h * 0.76);
  ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h);
  ctx.closePath(); ctx.fillStyle = "#eec27a"; ctx.fill();
  ctx.strokeStyle = "rgba(146,102,52,0.35)"; ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(x, y + h * 0.76 + (h * 0.24 * i) / 4);
    ctx.lineTo(x + w, y + h * 0.76 + (h * 0.24 * i) / 4);
    ctx.stroke();
  }
}
