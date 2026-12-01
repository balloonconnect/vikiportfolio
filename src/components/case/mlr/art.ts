// Procedural sample artboards (a fictional pharma brand site) drawn onto a canvas, so the demo
// has real pixels to cut into sections, encode as JPG and place in a PDF.
export type Kind = "home" | "guide" | "mobile" | "tablet" | "strip";
const NAVY = "#14305a", BLUE = "#2f6fdb", SKY = "#e8f0fd", INK = "#1d2433", GREY = "#6b7385", LINE = "#d8deea", WARM = "#fff4e5";
const F = (px: number, w = 400) => `${w} ${px}px Inter, "Helvetica Neue", Arial, sans-serif`;

function rr(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function text(g: CanvasRenderingContext2D, s: string, x: number, y: number, px: number, col: string, w = 400, align: CanvasTextAlign = "left") { g.font = F(px, w); g.fillStyle = col; g.textAlign = align; g.textBaseline = "alphabetic"; g.fillText(s, x, y); }
function wrap(g: CanvasRenderingContext2D, s: string, x: number, y: number, maxW: number, px: number, col: string, lh = 1.45, w = 400) {
  g.font = F(px, w); g.fillStyle = col; g.textAlign = "left"; const words = s.split(" "); let line = "", yy = y;
  for (const wd of words) { const t = line ? line + " " + wd : wd; if (g.measureText(t).width > maxW && line) { g.fillText(line, x, yy); line = wd; yy += px * lh; } else line = t; }
  g.fillText(line, x, yy); return yy + px * lh;
}
function button(g: CanvasRenderingContext2D, label: string, x: number, y: number, s: number, ghost = false) {
  g.font = F(18 * s, 600); const w = g.measureText(label).width + 56 * s, h = 52 * s;
  rr(g, x, y, w, h, 26 * s); if (ghost) { g.strokeStyle = BLUE; g.lineWidth = 2 * s; g.stroke(); } else { g.fillStyle = BLUE; g.fill(); }
  text(g, label, x + w / 2, y + h / 2 + 6 * s, 18 * s, ghost ? BLUE : "#fff", 600, "center"); return w;
}
function card(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, s: number, title: string, body: string, tint: string) {
  rr(g, x, y, w, h, 16 * s); g.fillStyle = "#fff"; g.fill(); g.strokeStyle = LINE; g.lineWidth = 1.5 * s; g.stroke();
  rr(g, x + 20 * s, y + 20 * s, w - 40 * s, h * 0.38, 10 * s); g.fillStyle = tint; g.fill();
  g.fillStyle = "#ffffff80"; g.beginPath(); g.arc(x + w / 2, y + 20 * s + h * 0.19, h * 0.09, 0, 7); g.fill();
  text(g, title, x + 24 * s, y + h * 0.38 + 66 * s, 22 * s, INK, 700); wrap(g, body, x + 24 * s, y + h * 0.38 + 100 * s, w - 48 * s, 16 * s, GREY);
}
function isi(g: CanvasRenderingContext2D, W: number, y: number, s: number, pad: number) {
  const h = 520 * s; g.fillStyle = "#f3f4f7"; g.fillRect(0, y, W, h);
  text(g, "IMPORTANT SAFETY INFORMATION", pad, y + 70 * s, 20 * s, NAVY, 800);
  const lines = ["Do not take Vexora if you are allergic to any of its ingredients.", "Tell your doctor about all medicines you take, including vitamins and supplements.", "Common side effects include headache, dizziness and mild nausea.", "Call your doctor right away if you notice swelling of the face, lips or tongue."];
  let yy = y + 120 * s; for (const l of lines) yy = wrap(g, l, pad, yy, W - pad * 2, 17 * s, INK, 1.5) + 10 * s;
  text(g, "Please see full Prescribing Information and Medication Guide.", pad, y + h - 60 * s, 16 * s, NAVY, 600); return y + h;
}
function header(g: CanvasRenderingContext2D, W: number, s: number, pad: number, mobile: boolean) {
  g.fillStyle = "#fff"; g.fillRect(0, 0, W, 96 * s); g.fillStyle = LINE; g.fillRect(0, 96 * s - 1, W, 1.5 * s);
  g.fillStyle = BLUE; g.beginPath(); g.arc(pad + 18 * s, 48 * s, 18 * s, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(pad + 18 * s, 48 * s, 7 * s, 0, 7); g.fill();
  text(g, "Cardiva", pad + 48 * s, 57 * s, 26 * s, NAVY, 800);
  if (mobile) { for (let k = 0; k < 3; k++) { g.fillStyle = NAVY; g.fillRect(W - pad - 28 * s, (38 + k * 9) * s, 28 * s, 3 * s); } return; }
  let x = W - pad; for (const l of ["Contact", "Resources", "Savings", "Dosing", "About Vexora"]) { g.font = F(17 * s, 500); const w = g.measureText(l).width; x -= w; text(g, l, x, 54 * s, 17 * s, INK, 500); x -= 36 * s; }
}
function module(g: CanvasRenderingContext2D, W: number, y: number, s: number, pad: number, n: number, mobile: boolean) {
  const titles = ["How Vexora works", "Who it may help", "Starting your treatment", "Questions to ask your doctor", "Support and savings", "Lifestyle and daily habits"];
  const t = titles[n % titles.length], h = (mobile ? 1250 : 700) * s; g.fillStyle = n % 2 ? "#fff" : SKY; g.fillRect(0, y, W, h);
  text(g, `0${(n % 6) + 1}`, pad, y + 80 * s, 16 * s, BLUE, 700); text(g, t, pad, y + 140 * s, (mobile ? 34 : 42) * s, NAVY, 800);
  wrap(g, "Vexora is a once-daily tablet that helps lower the risk of cardiovascular events when taken with a heart-healthy lifestyle. Your doctor will decide if it is right for you.", pad, y + 190 * s, Math.min(W - pad * 2, 760 * s), 18 * s, GREY, 1.55);
  const tints = ["#bcd3fa", "#cfe9dc", "#f6d9c4"], names = ["Clinical results", "Dosing guide", "Patient stories"];
  const cols = mobile ? 1 : 3, gap = 28 * s, cw = (W - pad * 2 - gap * (cols - 1)) / cols, ch = (mobile ? 270 : 330) * s;
  for (let k = 0; k < 3; k++) { const cx = pad + (k % cols) * (cw + gap), cy = y + 300 * s + Math.floor(k / cols) * (ch + gap); card(g, cx, cy, cw, ch, s, names[k], "Learn what to expect and how to talk with your care team.", tints[k]); }
  return y + h;
}
export function draw(g: CanvasRenderingContext2D, kind: Kind, W: number, H: number) {
  const mobile = kind === "mobile", s = mobile ? W / 390 : kind === "tablet" ? W / 820 : kind === "strip" ? 1 : W / 1440, pad = mobile ? 28 * s : kind === "tablet" ? 48 * s : 120 * s;
  g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
  if (kind === "strip") { // campaign banner, many panels in a row
    const pw = 1200; for (let x = 0, k = 0; x < W; x += pw, k++) {
      const gr = g.createLinearGradient(x, 0, x + pw, H); gr.addColorStop(0, k % 2 ? "#14305a" : "#2f6fdb"); gr.addColorStop(1, k % 2 ? "#2f6fdb" : "#14305a"); g.fillStyle = gr; g.fillRect(x, 0, pw, H);
      text(g, ["Live better,", "every day.", "Talk to your doctor", "about Vexora."][k % 4], x + 80, H / 2 + 20, 84, "#fff", 800); g.fillStyle = "#ffffff30"; g.beginPath(); g.arc(x + pw - 160, H / 2, 150, 0, 7); g.fill();
    } return;
  }
  header(g, W, s, pad, mobile);
  // hero
  const hh = (mobile ? 1100 : kind === "tablet" ? 760 : 760) * s; const gr = g.createLinearGradient(0, 96 * s, W, hh); gr.addColorStop(0, "#14305a"); gr.addColorStop(1, "#2f6fdb"); g.fillStyle = gr; g.fillRect(0, 96 * s, W, hh - 96 * s);
  text(g, "FOR ADULTS WITH HIGH CHOLESTEROL", pad, 96 * s + 110 * s, 15 * s, "#bcd3fa", 700);
  let yy = 96 * s + 190 * s; g.font = F((mobile ? 40 : 62) * s, 800); g.fillStyle = "#fff"; for (const l of mobile ? ["Heart health,", "made simpler."] : ["Heart health,", "made simpler."]) { g.fillText(l, pad, yy); yy += (mobile ? 52 : 78) * s; }
  wrap(g, "Vexora helps lower LDL cholesterol when added to diet and exercise.", pad, yy + 8 * s, Math.min(W - pad * 2, 560 * s), (mobile ? 18 : 22) * s, "#dfe9fb", 1.5); yy += (mobile ? 110 : 130) * s;
  const bw = button(g, "See if Vexora is right for you", pad, yy, s); if (!mobile) button(g, "Savings card", pad + bw + 18 * s, yy, s, true).valueOf(); else button(g, "Savings card", pad, yy + 70 * s, s, true);
  if (!mobile) { rr(g, W - pad - 460 * s, 180 * s, 460 * s, 480 * s, 24 * s); g.fillStyle = "#ffffff22"; g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(W - pad - 230 * s, 400 * s, 110 * s, 0, 7); g.fill(); g.fillStyle = BLUE; g.beginPath(); g.arc(W - pad - 230 * s, 400 * s, 60 * s, 0, 7); g.fill(); }
  else { rr(g, pad, 96 * s + 640 * s, W - pad * 2, 260 * s, 20 * s); g.fillStyle = "#ffffff22"; g.fill(); }
  // modules until the artboard is full, ISI block at the very end
  let y = hh, n = 0; const isiH = 520 * s; while (y + (mobile ? 1250 : 700) * s + isiH <= H) { y = module(g, W, y, s, pad, n++, mobile); }
  g.fillStyle = WARM; g.fillRect(0, y, W, H - isiH - y); y = H - isiH; isi(g, W, y, s, pad);
}
export async function png(kind: Kind, W: number, H: number, x0: number, y0: number, w: number, h: number, scale = 1): Promise<Uint8Array> {
  const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(w * scale)); c.height = Math.max(1, Math.round(h * scale));
  const g = c.getContext("2d")!; g.scale(scale, scale); g.translate(-x0, -y0); g.beginPath(); g.rect(x0, y0, w, h); g.clip(); draw(g, kind, W, H);
  const b: Blob = await new Promise((r) => c.toBlob((x) => r(x!), "image/png")); const out = new Uint8Array(await b.arrayBuffer()); c.width = c.height = 0; return out;
}
