"use client";

import { useEffect, useRef, useState } from "react";
import type { Ground } from "./macro-scene";
import { SHOTS } from "./shots";

/*
 * Harness: /lab/macro lists the shots; /lab/macro?shot=ply-edge&ground=paper
 * [&scale=0.5&samples=16] builds one and exposes window.__macro:
 *   { ready: true, render(): string }  render() returns a PNG data URL.
 * The wide veneer crops are served from .cache by the render script
 * (request intercept on /lab/macro/__tex/).
 */
type Params = { shot: string; ground: Ground; scale: number; samples?: number } | null;

export default function MacroLab() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [params, setParams] = useState<Params | undefined>(undefined);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const shot = q.get("shot");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the URL after hydration
    setParams(
      shot
        ? {
            shot,
            ground: q.get("ground") === "stage" ? "stage" : "paper",
            scale: q.has("scale") ? parseFloat(q.get("scale")!) : 1,
            samples: q.has("samples") ? parseInt(q.get("samples")!, 10) : undefined,
          }
        : null,
    );
  }, []);

  useEffect(() => {
    if (!params || !canvasRef.current) return;
    const entry = SHOTS.find((s) => s.name === params.shot);
    if (!entry) return;
    const canvas = canvasRef.current;
    let disposed = false;
    let dispose = () => {};
    import("./macro-scene").then(({ createMacroScene }) => {
      if (disposed) return;
      const scene = createMacroScene({
        canvas,
        shot: entry.spec,
        ground: params.ground,
        scale: params.scale,
        samples: params.samples,
        faceBase: "/media/seam/tex",
        wideBase: "/lab/macro/__tex",
      });
      dispose = () => scene.dispose();
      scene.ready.then(
        () => {
          if (disposed) return;
          (window as unknown as { __macro: unknown }).__macro = {
            ready: true,
            render: () => {
              scene.render();
              return canvas.toDataURL("image/png");
            },
          };
          setStatus("ready");
        },
        (err) => setStatus(`error: ${String(err)}`),
      );
    });
    return () => {
      disposed = true;
      dispose();
    };
  }, [params]);

  if (params === null) {
    return (
      <main style={{ padding: 32, fontFamily: "ui-monospace, monospace", fontSize: 14, lineHeight: 1.8 }}>
        <h1>Macro stills</h1>
        <ul>
          {SHOTS.flatMap((s) =>
            (s.grounds ?? ["paper" as Ground]).map((g) => (
              <li key={`${s.name}-${g}`}>
                <a href={`/lab/macro?shot=${s.name}&ground=${g}&scale=0.5&samples=24`} data-file={s.grounds ? `${s.name}-${g}` : s.name}>
                  {s.name} {s.grounds ? g : ""}
                </a>
              </li>
            )),
          )}
        </ul>
      </main>
    );
  }

  return (
    <main style={{ background: "#111", minHeight: "100vh" }}>
      <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "auto" }} data-status={status} />
      <p style={{ color: "#999", font: "12px ui-monospace, monospace", padding: 8 }}>
        {params && !SHOTS.some((s) => s.name === params.shot) ? `unknown shot ${params.shot}` : status}
      </p>
    </main>
  );
}
