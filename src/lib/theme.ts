/**
 * Roda no <head> antes da pintura: aplica o tema salvo (ou o do sistema) para não piscar.
 * Fica fora do módulo "use client" para o layout (servidor) receber a string em si.
 */
export const themeScript = `try{var t=localStorage.getItem("tema");if(t==="escuro"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;
