const ink = "rgba(236,234,230,0.55)";
const faint = "rgba(236,234,230,0.18)";
const accent = "var(--accent)";

function Frame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 400 280"
      role="img"
      aria-label={label}
      className="draw h-full w-full"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

function Keystone() {
  const tools = ["AGENTS.md", "CLAUDE.md", "copilot", "cursor"];
  return (
    <Frame label="An arch held by one keystone, with the rulebook flowing to four AI tool files">
      <path d="M70 230V150a130 110 0 0 1 260 0v80" stroke={ink} strokeWidth="1.5" />
      <path d="M100 230V152a100 84 0 0 1 200 0v78" stroke={faint} strokeWidth="1.5" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = Math.PI * (1 - (i + 0.5) / 6);
        const x1 = 200 + 100 * Math.cos(a);
        const y1 = 152 - 84 * Math.sin(a);
        const x2 = 200 + 130 * Math.cos(a);
        const y2 = 150 - 110 * Math.sin(a);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={faint} strokeWidth="1.5" />;
      })}
      <path d="M184 40h32l-6 30h-20z" stroke={accent} strokeWidth="2" fill="rgba(255,138,61,0.12)" />
      <line x1="200" y1="70" x2="200" y2="118" stroke={accent} strokeWidth="1.5" strokeDasharray="3 5" />
      {tools.map((tool, i) => {
        const x = 92 + i * 62;
        return (
          <g key={tool}>
            <path d={`M200 118 C200 150 ${x + 27} 150 ${x + 27} 188`} stroke={faint} strokeWidth="1.2" />
            <rect x={x} y="188" width="54" height="30" rx="6" stroke={ink} strokeWidth="1.2" />
            <text x={x + 27} y="207" textAnchor="middle" fill={ink} fontSize="8.5" fontFamily="var(--font-jetbrains)">
              {tool}
            </text>
          </g>
        );
      })}
      <text x="200" y="258" textAnchor="middle" fill={accent} fontSize="9" fontFamily="var(--font-jetbrains)" letterSpacing="2">
        KEYSTONE CHECK · NO DRIFT
      </text>
    </Frame>
  );
}

function FasterRag() {
  const dots = [
    [222, 70], [246, 92], [232, 118], [262, 128], [214, 140], [250, 156], [228, 178], [268, 196],
  ];
  return (
    <Frame label="Documents split into chunks, matched as vectors, and answered with citations">
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={40 + i * 10} y={60 + i * 12} width="78" height="100" rx="6" stroke={i === 2 ? ink : faint} strokeWidth="1.3" fill="#0b0c0e" />
          {i === 2
            ? [0, 1, 2, 3, 4].map((l) => (
                <line key={l} x1="72" y1={102 + l * 14} x2={l % 2 ? 122 : 130} y2={102 + l * 14} stroke={faint} strokeWidth="1.3" />
              ))
            : null}
        </g>
      ))}
      <path d="M140 130h50" stroke={faint} strokeWidth="1.3" strokeDasharray="2 4" />
      <circle cx="240" cy="132" r="78" stroke={faint} strokeWidth="1" />
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 2 || i === 5 ? 5 : 3} stroke={i === 2 || i === 5 ? accent : ink} strokeWidth="1.4" fill={i === 2 || i === 5 ? accent : "none"} />
      ))}
      <path d="M232 118 L250 156" stroke={accent} strokeWidth="1.2" />
      <rect x="150" y="222" width="210" height="34" rx="8" stroke={ink} strokeWidth="1.3" />
      <text x="164" y="243" fill={ink} fontSize="9.5" fontFamily="var(--font-jetbrains)">
        30 days&apos; written notice
      </text>
      <text x="316" y="243" fill={accent} fontSize="9.5" fontFamily="var(--font-jetbrains)">
        [1][2]
      </text>
      <path d="M240 210v12" stroke={accent} strokeWidth="1.3" />
    </Frame>
  );
}

function Sentinel() {
  const checks = ["SAST", "SUPPLY CHAIN", "SANDBOX RUN", "RED TEAM"];
  return (
    <Frame label="An agent inside a shield passing four verification checks to earn a trust score">
      <path d="M110 46l70 -20 70 20v64c0 52-32 84-70 100-38-16-70-48-70-100z" stroke={ink} strokeWidth="1.5" />
      <path d="M126 58l54 -15 54 15v52c0 42-24 68-54 82-30-14-54-40-54-82z" stroke={faint} strokeWidth="1.2" />
      <rect x="156" y="88" width="48" height="48" rx="10" stroke={accent} strokeWidth="1.8" />
      <circle cx="172" cy="106" r="3" fill={accent} />
      <circle cx="188" cy="106" r="3" fill={accent} />
      <path d="M170 121h20" stroke={accent} strokeWidth="1.8" />
      {checks.map((check, i) => (
        <g key={check}>
          <path d={`M252 ${70 + i * 34}h22`} stroke={faint} strokeWidth="1.2" />
          <circle cx="284" cy={70 + i * 34} r="7" stroke={accent} strokeWidth="1.4" />
          <path d={`M280.5 ${70 + i * 34}l2.5 2.5 4.5-5`} stroke={accent} strokeWidth="1.4" />
          <text x="298" y={73 + i * 34} fill={ink} fontSize="9" fontFamily="var(--font-jetbrains)" letterSpacing="1">
            {check}
          </text>
        </g>
      ))}
      <path d="M100 248a80 80 0 0 1 160 0" stroke={faint} strokeWidth="6" />
      <path d="M100 248a80 80 0 0 1 132 -61" stroke={accent} strokeWidth="6" />
      <text x="180" y="244" textAnchor="middle" fill={ink} fontSize="10" fontFamily="var(--font-jetbrains)" letterSpacing="2">
        TRUST SCORE
      </text>
    </Frame>
  );
}

function Twinrun() {
  const rows = [0, 1, 2, 3, 4, 5];
  return (
    <Frame label="Legacy and target records compared field by field, with one difference highlighted">
      <text x="60" y="42" fill={ink} fontSize="9" fontFamily="var(--font-jetbrains)" letterSpacing="2">LEGACY</text>
      <text x="236" y="42" fill={ink} fontSize="9" fontFamily="var(--font-jetbrains)" letterSpacing="2">TARGET</text>
      {rows.map((r) => {
        const y = 58 + r * 30;
        const diff = r === 3;
        return (
          <g key={r}>
            <rect x="60" y={y} width="120" height="20" rx="4" stroke={diff ? accent : faint} strokeWidth="1.2" />
            <rect x="236" y={y} width="120" height="20" rx="4" stroke={diff ? accent : faint} strokeWidth="1.2" />
            <line x1="70" y1={y + 10} x2={diff ? 150 : 160} y2={y + 10} stroke={ink} strokeWidth="1.2" />
            <line x1="246" y1={y + 10} x2={diff ? 320 : 336} y2={y + 10} stroke={ink} strokeWidth="1.2" />
            <path d={`M184 ${y + 10}h48`} stroke={diff ? accent : faint} strokeWidth="1.2" strokeDasharray={diff ? undefined : "2 4"} />
            {diff ? (
              <text x="208" y={y + 6} textAnchor="middle" fill={accent} fontSize="11" fontFamily="var(--font-jetbrains)">≠</text>
            ) : (
              <text x="208" y={y + 6} textAnchor="middle" fill={faint} fontSize="10" fontFamily="var(--font-jetbrains)">=</text>
            )}
          </g>
        );
      })}
      <text x="208" y="258" textAnchor="middle" fill={accent} fontSize="9" fontFamily="var(--font-jetbrains)" letterSpacing="1.5">
        BALANCE  −123.45 ≠ −123.40
      </text>
    </Frame>
  );
}

function Chesterton() {
  const events = [
    { x: 80, label: "PR #88" },
    { x: 170, label: "FIN-219" },
    { x: 250, label: "PR #482" },
    { x: 330, label: "INC-212" },
  ];
  return (
    <Frame label="A fence with one post highlighted, linked to the commits, tickets and incidents that explain it">
      <path d="M50 96h300M50 130h300" stroke={faint} strokeWidth="1.5" />
      {[70, 120, 170, 220, 270, 320].map((x) => (
        <path key={x} d={`M${x} 150V72l10-12 10 12v78`} stroke={x === 220 ? accent : ink} strokeWidth={x === 220 ? 2 : 1.4} fill={x === 220 ? "rgba(255,138,61,0.1)" : "none"} />
      ))}
      <path d="M230 150v40" stroke={accent} strokeWidth="1.3" strokeDasharray="3 4" />
      <path d="M50 206h300" stroke={ink} strokeWidth="1.3" />
      {events.map((event) => (
        <g key={event.label}>
          <path d={`M230 190 Q${(230 + event.x) / 2} 196 ${event.x} 206`} stroke={faint} strokeWidth="1" />
          <circle cx={event.x} cy="206" r="5" stroke={accent} strokeWidth="1.5" fill="#0b0c0e" />
          <text x={event.x} y="230" textAnchor="middle" fill={ink} fontSize="9" fontFamily="var(--font-jetbrains)">
            {event.label}
          </text>
        </g>
      ))}
      <text x="200" y="262" textAnchor="middle" fill={accent} fontSize="9" fontFamily="var(--font-jetbrains)" letterSpacing="2">
        WHY IS THIS HERE?
      </text>
    </Frame>
  );
}

const art: Record<string, () => React.ReactElement> = {
  keystone: Keystone,
  fasterrag: FasterRag,
  sentinel: Sentinel,
  twinrun: Twinrun,
  chesterton: Chesterton,
};

export function ProductArt({ slug }: { slug: string }) {
  const Art = art[slug];
  return Art ? <Art /> : null;
}
