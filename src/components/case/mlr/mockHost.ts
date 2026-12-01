// Stand-in for the Figma side of MLR Page Creator. The real UI (public/plugin/mlr/ui.html, built from
// github.com/balloonconnect/mlr-page-creator) sends the same messages it sends in Figma and expects the same replies.
// Artboards are drawn on a canvas; cutting into sections, JPG encoding and the PDF are done by the plugin's own code.
import { buildLayout, DEFAULT_SETTINGS, type Settings } from "./geometry";
import { png, type Kind } from "./art";
type Msg = Record<string, any>;
type Board = { id: string; name: string; pageId: string; pageName: string; pageIndex: number; seq: number; device: "desktop" | "tablet" | "mobile"; width: number; height: number; kind: Kind };

const mkB = (id: string, name: string, pageIndex: number, seq: number, device: Board["device"], width: number, height: number, kind: Kind): Board =>
  ({ id, name, pageId: `p${pageIndex}`, pageName: pageIndex ? "Campaign" : "Brand site", pageIndex, seq, device, width, height, kind });
export const BOARDS: Board[] = [
  mkB("1:1", "Homepage – Desktop", 0, 0, "desktop", 1440, 3600, "home"),
  mkB("1:2", "Treatment guide – Desktop", 0, 1, "desktop", 1440, 14200, "guide"),
  mkB("1:3", "Homepage – Mobile", 0, 2, "mobile", 390, 3800, "mobile"),
  mkB("1:4", "Dosing – Tablet", 0, 3, "tablet", 820, 2900, "tablet"),
  mkB("2:1", "Campaign strip – Desktop", 1, 4, "desktop", 13200, 720, "strip"),
];
const PAGES = [{ id: "p0", name: "Brand site", frames: 4 }, { id: "p1", name: "Campaign", frames: 1 }];
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function createHost(post: (m: Msg) => void, opts: { dark: boolean }) {
  let alive = true, cancel = false, running = false, nextRpc = 1; const pending = new Map<number, (r: Msg) => void>(); const store: Record<string, unknown> = {};
  const rpc = (op: Msg) => new Promise<Msg>((res) => { const reqId = nextRpc++; pending.set(reqId, res); post({ type: "rpc", reqId, op }); });
  const ok = async (op: Msg) => { const r = await rpc(op); if (!r.ok) throw new Error(r.error || "UI step failed"); return r.data; };

  async function thumbs(ids: string[]) {
    for (const id of ids) { const b = BOARDS.find((x) => x.id === id); if (!alive) return; if (!b) continue; const sc = 160 / b.width; const hh = Math.min(b.height, 160 / sc * 0.75);
      post({ type: "thumb", id, png: await png(b.kind, b.width, b.height, 0, 0, b.width, hh, sc) }); await sleep(40); }
  }
  async function generate(ids: string[], devices: Record<string, string>, settings: Settings) {
    running = true; cancel = false;
    const rank = (b: Board) => (((devices[b.id] ?? b.device) === "mobile") ? 1 : 0) * 1000 + b.seq;
    const list = ids.map((i) => BOARDS.find((b) => b.id === i)!).filter(Boolean).sort((a, b) => rank(a) - rank(b));
    let completed = 0;
    for (const b of list) {
      if (cancel || !alive) break;
      const layout = buildLayout(b.width, b.height, settings);
      const tiles = layout.sections.reduce((n, s) => n + s.tiles.length, 0); let t = 0;
      const prog = (operation: string) => post({ type: "gen-progress", artboard: b.name, operation, percent: Math.round((t / tiles) * 100), completed, failed: 0, total: list.length });
      prog("Preparing sections"); await ok({ op: "beginArtboard", artboardId: b.id, name: b.name, device: devices[b.id] ?? b.device, seq: b.seq, layout });
      for (const s of layout.sections) for (let ti = 0; ti < s.tiles.length; ti++) {
        if (cancel || !alive) break; const tl = s.tiles[ti], sid = `${b.id}-${s.index}-${ti}`;
        prog(`Encoding section ${s.index + 1} of ${layout.sections.length}`);
        const data = await png(b.kind, b.width, b.height, s.srcX + tl.x, s.srcY + tl.y, tl.width, tl.height);
        await ok({ op: "loadSource", sourceId: sid, png: data });
        await ok({ op: "encodeTile", artboardId: b.id, sourceId: sid, section: s.index, tile: ti, srcX: 0, srcY: 0, width: tl.width, height: tl.height, quality: settings.jpgQuality, background: settings.background });
        await ok({ op: "releaseSource", sourceId: sid }); t++; prog("Placing image tiles"); await sleep(60);
      }
      if (cancel || !alive) { await rpc({ op: "discardArtboard", artboardId: b.id }); break; }
      await ok({ op: "commitArtboard", artboardId: b.id }); completed++;
      post({ type: "gen-row", row: { id: b.id, name: b.name, device: devices[b.id] ?? b.device, status: "done", layout, outputFrameId: `out-${b.id}` } });
    }
    running = false; post({ type: "gen-finished", cancelled: cancel, completed, failed: 0 });
  }

  const handle = (m: Msg) => {
    switch (m.type) {
      case "list-pages": return post({ type: "pages", pages: PAGES });
      case "scan": {
        const pick = m.pageId === "all" ? BOARDS : BOARDS.filter((b) => b.pageId === m.pageId);
        post({ type: "scan-progress", done: 0, total: 2, pageName: "Brand site" });
        setTimeout(() => post({ type: "scan-progress", done: 1, total: 2, pageName: "Campaign" }), 250);
        setTimeout(() => post({ type: "scan-result", result: { pageCount: m.pageId === "all" ? 2 : 1, artboards: pick.map((b) => {
          const s = buildLayout(b.width, b.height, { ...DEFAULT_SETTINGS, ...m.settings });
          return { id: b.id, name: b.name, pageId: b.pageId, pageName: b.pageName, pageIndex: b.pageIndex, seq: b.seq, device: b.device, width: b.width, height: b.height, splitRequired: s.sections.length > 1, sections: s.sections.length }; }) } }), 600);
        return;
      }
      case "thumbs": return void thumbs(m.ids || []);
      case "generate": return void generate(m.ids, m.devices || {}, { ...DEFAULT_SETTINGS, ...m.settings });
      case "cancel": cancel = true; return;
      case "store-set": store[m.key] = m.value; return;
      case "store-get": return post({ type: "store-value", key: m.key, value: store[m.key] ?? null });
      case "rpc-result": { const f = pending.get(m.reqId); if (f) { pending.delete(m.reqId); f(m); } return; }
      default: return; // locate, resize, open-output, notify: nothing to do outside Figma
    }
  };
  void opts; void running;
  return { handle, dispose: () => { alive = false; cancel = true; } };
}
