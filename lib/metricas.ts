import { track, type BeforeSendEvent } from "@vercel/analytics";

// La web analizada va en ?url=...: no se envía a las estadísticas.
export function sinWebAnalizada(e: BeforeSendEvent) {
  const u = new URL(e.url);
  u.searchParams.delete("url");
  return { ...e, url: u.toString() };
}

// Cuenta cada análisis lanzado (evento "Auditoria" en Vercel Analytics).
export function contarAuditoria() {
  // Si el análisis arranca antes de cargar el script (enlace con ?url=), todo queda en cola:
  // primero el filtro y después el evento.
  const w = window as any;
  w.va ??= (...p: unknown[]) => { (w.vaq ??= []).push(p); };
  w.va("beforeSend", sinWebAnalizada);
  track("Auditoria");
}
