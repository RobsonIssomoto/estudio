"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Tamanho real em que o site é carregado; depois é reduzido (scale) para caber na moldura. */
const devices = {
  desktop: { label: "Desktop", width: 1280, height: 800 },
  celular: { label: "Celular", width: 390, height: 844 },
} as const;

type Device = keyof typeof devices;

/**
 * Prévia de um site publicado. Mostra o print como capa e só carrega o iframe quando a pessoa
 * pede ("Ver ao vivo" ou escolhendo Desktop/Celular), para a página continuar leve.
 */
export function LivePreview({ url, image, title }: { url: string; image?: string; title: string }) {
  const [live, setLive] = useState(false);
  const [device, setDevice] = useState<Device>("desktop");
  const [box, setBox] = useState({ width: 0, height: 0 });
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      setBox({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const d = devices[device];
  const isPhone = device === "celular";
  // No celular sobra uma margem em volta da moldura do aparelho.
  const scale = Math.min(box.width / d.width, (box.height * (isPhone ? 0.92 : 1)) / d.height) || 0;

  function choose(next: Device) {
    setDevice(next);
    setLive(true);
  }

  return (
    <div className="border-border bg-card overflow-hidden rounded-3xl border">
      {/* Barra do navegador: bolinhas, endereço e a escolha do aparelho. */}
      <div className="border-border flex items-center gap-3 border-b px-4 py-3">
        <span aria-hidden className="flex gap-1.5">
          <span className="bg-border size-2.5 rounded-full" />
          <span className="bg-border size-2.5 rounded-full" />
          <span className="bg-border size-2.5 rounded-full" />
        </span>
        <span className="text-muted-foreground min-w-0 flex-1 truncate text-sm">
          {url.replace(/^https?:\/\//, "")}
        </span>
        <div
          role="group"
          aria-label={`Ver ${title} como`}
          className="bg-muted flex shrink-0 rounded-full p-1"
        >
          {(Object.keys(devices) as Device[]).map((key) => {
            const active = live && device === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => choose(key)}
                className={`rounded-full px-3 py-1.5 text-sm font-bold transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {devices[key].label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={boxRef}
        className={`bg-muted relative overflow-hidden ${
          live && isPhone ? "aspect-[4/5] sm:aspect-square" : "aspect-[16/10]"
        }`}
      >
        {live ? (
          <>
            <p className="text-muted-foreground absolute inset-0 grid place-items-center text-sm">
              Carregando o site…
            </p>
            {scale > 0 && (
              <div
                className={`absolute top-1/2 left-1/2 overflow-hidden ${
                  isPhone ? "ring-foreground rounded-[3rem] ring-[14px]" : ""
                }`}
                style={{
                  width: d.width,
                  height: d.height,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                }}
              >
                <iframe
                  src={url}
                  title={`Prévia ao vivo: ${title}`}
                  className="size-full border-0"
                />
              </div>
            )}
          </>
        ) : (
          <>
            {image && (
              <Image
                src={image}
                alt={`Página inicial do projeto ${title}`}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover object-top"
              />
            )}
            <div className="absolute inset-0 grid place-items-center bg-black/0 transition-colors hover:bg-black/20">
              <button
                type="button"
                onClick={() => setLive(true)}
                className="bg-background text-foreground rounded-full px-6 py-3.5 font-bold shadow-lg transition-transform hover:scale-105"
              >
                Ver ao vivo
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
