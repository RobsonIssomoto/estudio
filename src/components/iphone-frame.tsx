import type { ReactNode } from "react";

/** Moldura de iPhone (estilo 15/16: Dynamic Island, bordas finas e botões laterais). */
export function IphoneFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const button = "bg-device-edge absolute w-[3px]";
  return (
    <div
      className={`bg-device ring-device-edge relative w-[270px] rounded-[3.1rem] p-[10px] shadow-[0_40px_80px_-20px_rgb(0_0_0/0.45)] ring-1 sm:w-[290px] ${className}`}
    >
      {/* Botões: ação e volume à esquerda, power à direita. */}
      <span aria-hidden className={`${button} top-[110px] -left-[3px] h-7 rounded-l`} />
      <span aria-hidden className={`${button} top-[155px] -left-[3px] h-12 rounded-l`} />
      <span aria-hidden className={`${button} top-[215px] -left-[3px] h-12 rounded-l`} />
      <span aria-hidden className={`${button} top-[170px] -right-[3px] h-20 rounded-r`} />

      <div className="bg-background relative aspect-[9/19.5] overflow-hidden rounded-[2.5rem]">
        <span
          aria-hidden
          className="bg-device absolute top-2.5 left-1/2 z-20 h-[26px] w-[88px] -translate-x-1/2 rounded-full"
        />
        {children}
        <span
          aria-hidden
          className="absolute bottom-2 left-1/2 z-20 h-1 w-24 -translate-x-1/2 rounded-full bg-white/80 mix-blend-difference"
        />
      </div>
    </div>
  );
}
