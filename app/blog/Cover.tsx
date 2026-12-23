import { useId } from "react";

const descriptions: Record<string, string> = {
  "aegis-cloud": "Checkout exceeded forecast by $23,137.02 during an approved launch. An archive exceeded forecast by $47.89 after external access changed.",
  "relay-telemetry": "Events A and B reached the expected table. Event C should be quarantined but arrived with valid events.",
  "gatehouse-mcp": "The balance moves from $480 to $479. The original $125 review now refers to a previous version of the case."
};

function Cost() {
  return (
    <>
      <g fill="#102b42" stroke="#385771">
        <rect x="32" y="41" width="279" height="220" rx="16"/>
        <rect x="329" y="41" width="279" height="220" rx="16"/>
      </g>
      <g fill="#cde2f3" fontSize="21">
        <text x="55" y="83">Checkout</text><text x="352" y="83">Archive</text>
      </g>
      <g fontSize="37" fontWeight="650" letterSpacing="-1.4" fill="#f3faff">
        <text x="55" y="137">+$23,137.02</text><text x="352" y="137">+$47.89</text>
      </g>
      <path d="M56 164H286 M354 164H582" stroke="#37566d"/>
      <g stroke="#7febd7" fill="none" strokeWidth="3">
        <circle cx="71" cy="211" r="15"/><path d="m64 211 5 5 10-11"/>
      </g>
      <path d="M367 194l17 31h-34z M367 204v10m0 3v3" stroke="#ffd490" strokeWidth="3" strokeLinejoin="round" fill="none"/>
      <g fontSize="20"><text x="98" y="218" fill="#7febd7">Planned launch</text><text x="396" y="218" fill="#ffd490">External reader</text></g>
    </>
  );
}

function Routes() {
  return (
    <>
      <g fill="#c9eae6" fontSize="20" letterSpacing="1">
        <text x="39" y="57">EVENT ID</text><text x="410" y="57">DESTINATION</text>
      </g>
      <path d="M107 101H390 M107 167H235Q250 167 268 149L291 126Q304 113 320 113H390" stroke="#68e8ce" strokeWidth="4" fill="none"/>
      <path d="M107 233H219Q238 233 259 212L328 143Q347 124 390 124" fill="none" stroke="#ffc889" strokeWidth="4"/>
      <path d="M107 233H390" stroke="#acd0df" fill="none" strokeWidth="3" strokeDasharray="5 9"/>
      {["A","B","C"].map((id,i)=><g key={id} transform={`translate(80 ${101+i*66})`}>
        <circle r="25" fill="#0e2939" stroke={i===2?"#ffc889":"#68e8ce"} strokeWidth="2"/>
        <text textAnchor="middle" y="8" fontSize="24" fill="white">{id}</text>
      </g>)}
      <rect x="390" y="76" width="214" height="76" rx="12" fill="#0d373b" stroke="#68e8ce"/>
      <rect x="390" y="197" width="214" height="75" rx="12" fill="#102938" stroke="#809eb6" strokeDasharray="6 4"/>
      <text x="497" textAnchor="middle" y="122" fill="#98fae8" fontSize="26">Events</text>
      <text x="497" textAnchor="middle" y="242" fill="#caddf4" fontSize="25">Quarantine</text>
      <rect x="150" y="218" width="122" height="30" rx="5" fill="#102938"/>
      <text x="211" y="241" textAnchor="middle" fontSize="20" fill="#caddf4">Expected</text>
    </>
  );
}

function Approval() {
  return (
    <>
      <path d="M100 158H540" fill="none" stroke="#8879c8" strokeWidth="3"/>
      <path d="M366 146l12 12-12 12" stroke="#ccbaff" strokeWidth="4" fill="none"/>
      {[["Initial balance","$480","Review open"],["After $1 credit","$479","Review stale"]].map(([label,balance,state],i)=>(
        <g key={state} transform={`translate(${i?499:141} 0)`} textAnchor="middle">
          <rect x="-112" y="40" width="224" height="220" fill="#201e3a" stroke="#695e96" rx="15"/>
          <text y="87" fontSize="22" fill="#dbd0f9">{label}</text>
          <text y="159" fontSize="50" fontWeight="680" fill="#ffffff">{balance}</text>
          <text y="222" fontSize="23" fill={i?"#ffd391":"#a8f5e5"}>{state}</text>
        </g>
      ))}
      <text x="320" y="132" textAnchor="middle" fontSize="26" fill="#e5d7ff">−$1</text>
    </>
  );
}

export function Cover({ project, decorative = false }: { project: string; decorative?: boolean }) {
  const id = useId().replace(/:/g, "");
  const color = project === "aegis-cloud" ? "#12385b" : project === "relay-telemetry" ? "#0a383c" : "#2d2352";
  return (
    <svg width="640" height="300" viewBox="0 0 640 300"
      style={{display:"block",width:"100%",height:"auto",fontFamily:"var(--font-display), sans-serif", fontWeight:540}}
      role={decorative ? undefined : "img"} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : descriptions[project]}>
      <defs>
        <linearGradient id={id+"shade"} x2="1" y2="1">
          <stop stopColor={color}/><stop offset="1" stopColor="#060f1f"/>
        </linearGradient>
        <pattern id={id+"grid"} width="19" height="19" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1" fill="white" opacity=".11"/>
        </pattern>
      </defs>
      <rect width="640" height="300" fill={`url(#${id}shade)`}/>
      <rect width="640" height="300" fill={`url(#${id}grid)`}/>
      {project === "aegis-cloud" ? <Cost/> : project === "relay-telemetry" ? <Routes/> : <Approval/>}
    </svg>
  );
}
