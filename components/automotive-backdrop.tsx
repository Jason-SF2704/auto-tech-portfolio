export function AutomotiveBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="blueprint-grid absolute inset-0" />

      <TireTread className="absolute -top-40 -left-24 h-[150%] w-40 -rotate-[32deg] text-foreground opacity-[0.07] md:w-56" />
      <TireTread className="absolute -right-24 -bottom-40 h-[150%] w-40 -rotate-[32deg] text-foreground opacity-[0.07] md:w-56" />

      <EngineWireframe className="absolute top-20 -right-16 hidden w-[520px] text-blueprint opacity-30 md:block lg:right-4" />
      <SuspensionWireframe className="absolute -bottom-6 -left-10 hidden w-[440px] text-blueprint opacity-25 md:block" />

      <div className="matte-vignette absolute inset-0" />
    </div>
  )
}

function TireTread({ className }: { className?: string }) {
  return (
    <svg className={className} preserveAspectRatio="none" viewBox="0 0 120 1000" fill="none">
      <defs>
        <pattern id="tread" width="120" height="48" patternUnits="userSpaceOnUse">
          <path d="M6 4 L60 28 L114 4 L114 18 L60 42 L6 18 Z" fill="currentColor" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="120" height="1000" fill="url(#tread)" />
      <rect x="0" y="0" width="3" height="1000" fill="currentColor" />
      <rect x="117" y="0" width="3" height="1000" fill="currentColor" />
    </svg>
  )
}

function EngineWireframe({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 420 340" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
      {/* valve covers */}
      <path d="M120 70 L230 40 L250 70 L140 100 Z" />
      <path d="M230 40 L330 62 L318 92 L250 70" />
      {[0, 1, 2, 3].map((i) => (
        <circle key={`l${i}`} cx={148 + i * 24} cy={84 - i * 7} r="4" />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <circle key={`r${i}`} cx={262 + i * 16} cy={70 + i * 4} r="4" />
      ))}
      {/* intake runners */}
      {[0, 1, 2, 3].map((i) => (
        <path key={`run${i}`} d={`M${170 + i * 26} ${110 - i * 6} q 12 -30 34 -36`} />
      ))}
      <path d="M160 118 L300 86 L306 102 L166 136 Z" />
      {/* block */}
      <path d="M140 100 L140 210 L300 240 L318 92" />
      <path d="M140 210 L120 196 L120 70" />
      <path d="M150 150 L300 176" strokeDasharray="4 4" />
      {/* oil pan */}
      <path d="M150 214 L170 262 L290 280 L298 238" />
      <path d="M176 262 L176 270 L284 286 L290 280" />
      {/* front accessory drive */}
      <circle cx="92" cy="140" r="30" />
      <circle cx="92" cy="140" r="20" />
      <circle cx="92" cy="140" r="5" />
      <circle cx="66" cy="208" r="24" />
      <circle cx="66" cy="208" r="10" />
      <circle cx="112" cy="248" r="34" />
      <circle cx="112" cy="248" r="24" />
      <circle cx="112" cy="248" r="6" />
      <circle cx="44" cy="120" r="14" />
      <path d="M62 140 L42 208 M88 110 L44 106 M36 132 L42 208 M146 248 L122 140 M88 280 L46 222" />
      {/* exhaust manifold */}
      <path d="M318 110 q 30 10 40 40 q 6 20 -6 40 l -14 -6 q 10 -16 4 -30 q -8 -22 -30 -28" />
      <path d="M312 140 q 20 4 30 22 M308 170 q 18 2 28 16" />
      {/* callouts */}
      <path d="M250 40 L270 14 L360 14" strokeOpacity="0.7" />
      <path d="M300 30 L356 30 M300 24 L340 24" strokeOpacity="0.5" />
      <path d="M352 168 L392 210 L412 210" strokeOpacity="0.7" />
      <circle cx="400" cy="240" r="14" strokeOpacity="0.7" />
      <path d="M392 240 L408 240 M400 232 L400 248" strokeOpacity="0.7" />
      <path d="M298 280 L330 320 L410 320 M340 312 L400 312" strokeOpacity="0.6" />
      {/* dimension line */}
      <path d="M120 316 L300 316 M120 310 L120 322 M300 310 L300 322" strokeOpacity="0.5" />
    </svg>
  )
}

function SuspensionWireframe({ className }: { className?: string }) {
  const coil = Array.from({ length: 9 }, (_, i) => {
    const y = 40 + i * 14
    return `M168 ${y} C 196 ${y + 2}, 196 ${y + 9}, 168 ${y + 7} C 140 ${y + 5}, 140 ${y + 12}, 168 ${y + 14}`
  }).join(' ')

  return (
    <svg className={className} viewBox="0 0 440 380" fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
      {/* strut top mount */}
      <path d="M140 28 L196 28 L190 40 L146 40 Z" />
      <path d="M168 10 L168 28" />
      {/* coil spring */}
      <path d={coil} />
      {/* damper body */}
      <rect x="160" y="166" width="16" height="70" rx="2" />
      <path d="M152 170 L184 170" />
      {/* knuckle */}
      <path d="M162 236 L206 248 L218 300 L190 328 L160 310 Z" />
      <circle cx="194" cy="282" r="8" />
      {/* lower control arm */}
      <path d="M190 322 L40 336 L30 312 L170 300" />
      <circle cx="36" cy="324" r="9" />
      {/* tie rod */}
      <path d="M214 258 L16 252 M16 246 L16 258" />
      {/* wheel and tire */}
      <circle cx="300" cy="282" r="96" />
      <circle cx="300" cy="282" r="80" />
      <circle cx="300" cy="282" r="58" />
      <circle cx="300" cy="282" r="18" />
      {Array.from({ length: 5 }, (_, i) => {
        const a = (i * 72 * Math.PI) / 180
        const x1 = 300 + Math.cos(a) * 18
        const y1 = 282 + Math.sin(a) * 18
        const x2 = 300 + Math.cos(a) * 58
        const y2 = 282 + Math.sin(a) * 58
        return <path key={i} d={`M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}`} />
      })}
      {/* diagnostic trace */}
      <path
        d="M10 120 L60 120 L68 104 L76 138 L84 84 L92 132 L100 120 L130 120"
        strokeOpacity="0.8"
      />
      {/* dimension marks */}
      <path d="M60 60 L120 60 M60 54 L60 66 M120 54 L120 66" strokeOpacity="0.5" />
      <path d="M20 150 L20 230 M14 150 L26 150 M14 230 L26 230" strokeOpacity="0.5" />
    </svg>
  )
}
