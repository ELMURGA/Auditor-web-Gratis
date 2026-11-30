"use client";
import { Analytics } from "@vercel/analytics/next";
import { sinWebAnalizada } from "@/lib/metricas";

// Vercel Web Analytics (sin cookies). El auditor se sirve dentro de dazenty.com, que tiene su propia
// analítica en /_vercel/insights; por eso usa la ruta /va-auditor (rewrite en dazenty.com hacia este proyecto).
const RUTA = "/va-auditor";

export function Metricas() {
  return (
    <Analytics
      scriptSrc={`${RUTA}/script.js`}
      endpoint={RUTA}
      viewEndpoint={`${RUTA}/view`}
      eventEndpoint={`${RUTA}/event`}
      sessionEndpoint={`${RUTA}/session`}
      beforeSend={sinWebAnalizada}
    />
  );
}
