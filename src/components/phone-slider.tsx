"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Showcase } from "@/content/showcase";
import { IphoneFrame } from "./iphone-frame";

const INTERVAL = 4500;

function Screen({ s, priority }: { s: Showcase; priority: boolean }) {
  return (
    <div className="flex h-full w-full shrink-0 flex-col">
      <div className="relative h-[50%]">
        <Image
          src={s.image}
          alt={s.imageAlt}
          fill
          sizes="290px"
          priority={priority}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30" />
        <div className="absolute inset-x-0 top-0 flex justify-between px-7 pt-3.5 text-xs font-bold text-white">
          <span>9:41</span>
          <span aria-hidden>●●● ▮</span>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5 text-white">
          <p className="font-display text-2xl leading-tight font-extrabold">{s.business}</p>
          <p className="mt-1 text-xs opacity-90">{s.status}</p>
        </div>
      </div>
      <ul className="divide-border flex-1 divide-y px-5 py-2 text-sm">
        {s.items.map((item) => (
          <li key={item.name} className="flex justify-between py-3">
            <span>{item.name}</span>
            <span className="font-bold">{item.detail}</span>
          </li>
        ))}
      </ul>
      <div className="px-5 pb-9">
        <div className="bg-cta text-cta-foreground rounded-full py-3 text-center text-sm font-bold">
          {s.action}
        </div>
      </div>
    </div>
  );
}

/** Um iPhone só, com as telas de exemplo passando sozinhas (param no hover/foco). */
export function PhoneSlider({ showcases }: { showcases: Showcase[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % showcases.length), INTERVAL);
    return () => clearInterval(id);
  }, [paused, showcases.length]);

  const current = showcases[index];

  return (
    <div
      className="flex flex-col items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="group"
      aria-roledescription="carrossel"
      aria-label="Exemplos de sites"
    >
      <IphoneFrame>
        <div
          className="flex h-full transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {showcases.map((s, i) => (
            <div key={s.business} className="h-full w-full shrink-0" aria-hidden={i !== index}>
              <Screen s={s} priority={i === 0} />
            </div>
          ))}
        </div>
      </IphoneFrame>

      <p className="mt-6 text-center text-base" aria-live="polite">
        <span className="font-bold">{current.niche}</span>
        <span className="text-muted-foreground"> · {current.service} (exemplo)</span>
      </p>
      <div className="mt-3 flex gap-2">
        {showcases.map((s, i) => (
          <button
            key={s.business}
            type="button"
            aria-label={`Ver exemplo: ${s.niche}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className="grid size-6 place-items-center"
          >
            <span
              className={`block h-2 rounded-full transition-all ${i === index ? "bg-primary w-6" : "bg-border w-2"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
