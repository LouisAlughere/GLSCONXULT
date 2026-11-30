import { useEffect } from "react";

export const CAL_LINK = "glsconxult/study-abroad-counseling";
const CAL_NAMESPACE = "study-abroad";

/** Official Cal.com element-click popup. Spread onto existing buttons; do not restyle them. */
export const calPopupProps = {
  "data-cal-link": CAL_LINK,
  "data-cal-namespace": CAL_NAMESPACE,
  "data-cal-config": '{"layout":"month_view"}',
} as const;

const SNIPPET = `(function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
Cal("init", "${CAL_NAMESPACE}", { origin: "https://cal.com" });
Cal.ns["${CAL_NAMESPACE}"]("ui", { styles: { branding: { brandColor: "#2EB5EA" } }, hideEventTypeDetails: false, layout: "month_view" });
Cal.ns["${CAL_NAMESPACE}"]("preload", { calLink: "${CAL_LINK}" });`;

export function CalEmbed() {
  useEffect(() => {
    if (document.querySelector("script[data-cal-embed]")) return;
    const script = document.createElement("script");
    script.dataset.calEmbed = "study-abroad";
    script.text = SNIPPET;
    document.head.appendChild(script);
  }, []);
  return null;
}
