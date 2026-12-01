"use client";
import { useEffect, useRef } from "react";
import { createHost } from "./mockHost";
import { SourceGate } from "../plugin/SourceGate";

const isDark = () => document.documentElement.dataset.theme === "dark";
// Runs the MLR Page Creator's real interface (public/plugin/mlr/ui.html) at its Figma window size, 500 x 800.
export function MlrFrame({ tall = false }: { tall?: boolean }) {
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const win = () => frame.current?.contentWindow ?? null;
    const host = createHost((m) => win()?.postMessage({ pluginMessage: m }, "*"), { dark: isDark() });
    const onMsg = (e: MessageEvent) => { if (e.source !== win()) return; const m = e.data?.pluginMessage; if (m) host.handle(m); };
    addEventListener("message", onMsg);
    const el = frame.current;
    const paint = () => { const d = el?.contentDocument?.documentElement; if (!d) return; const dk = isDark(); d.classList.toggle("figma-dark", dk); d.dataset.theme = dk ? "dark" : "light"; };
    // the UI asks for the page list as soon as it starts; answer again on load in case that request beat this listener
    const kick = () => { paint(); host.handle({ type: "list-pages" }); };
    el?.addEventListener("load", kick);
    if (el?.contentDocument?.readyState === "complete") kick();
    const mo = new MutationObserver(paint); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { removeEventListener("message", onMsg); el?.removeEventListener("load", kick); mo.disconnect(); host.dispose(); };
  }, []);
  return (
    <figure className="mx-auto w-full max-w-[500px]">
      <div className="overflow-hidden rounded-[14px] border border-secondary shadow-[0_10px_50px_#00000024]" data-cursor="grow">
        <iframe ref={frame} src="/plugin/mlr/ui.html" title="MLR Page Creator plugin, interactive demo" loading="lazy" className={`block w-full border-0 bg-surface ${tall ? "h-[800px]" : "h-[760px]"}`} />
      </div>
      <figcaption className="mt-3 text-[14px] text-muted">The plugin's real interface on a sample brand site. Scanning, sectioning, JPG encoding and the PDF are all done by the plugin's own code, right here in your browser. <SourceGate repo="https://github.com/balloonconnect/mlr-page-creator" /></figcaption>
    </figure>
  );
}
