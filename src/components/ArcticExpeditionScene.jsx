const FAR_MOUNTAIN_STUDS = [156, 178, 200, 520, 542, 564, 932, 954, 976, 1218, 1240, 1262];
const TERRAIN_STUDS = [
  40, 80, 120, 160, 200, 240, 560, 600, 640, 680, 720, 760,
  800, 840, 880, 920, 960, 1000, 1040, 1080, 1120, 1160, 1200, 1240, 1280, 1320, 1360, 1400,
];

export default function ArcticExpeditionScene() {
  return (
    <div className="arctic-stage" aria-hidden="true">
      {/* 1. Polar sky, soft sunlight & drifting atmospheric fog */}
      <div className="arctic-sky-backdrop" />
      <div className="arctic-polar-sun" />
      <div className="arctic-fog-layer arctic-fog-layer--1" />
      <div className="arctic-fog-layer arctic-fog-layer--2" />

      {/* 2. Snow-covered LEGO brick mountains (Far & Mid ridges) */}
      <svg
        className="arctic-layer arctic-mountains-far"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Far brick mountain range */}
        <path
          d="M0,330 H120 V260 H144 V210 H224 V260 H260 V300 H420 V245 H490 V180 H592 V245 H640 V290 H860 V220 H912 V155 H1004 V220 H1060 V275 H1188 V215 H1290 V275 H1360 V310 H1440 V420 H0 Z"
          fill="#B9E2FC"
        />
        {/* Stepped white snow caps */}
        <path
          d="M144,210 H224 V232 H144 Z M120,260 H144 V276 H120 Z M490,180 H592 V206 H490 Z M420,245 H490 V260 H420 Z M912,155 H1004 V184 H912 Z M860,220 H912 V236 H860 Z M1188,215 H1290 V236 H1188 Z"
          fill="#FFFFFF"
        />
        {/* Studs along flat far mountain peaks */}
        {FAR_MOUNTAIN_STUDS.map((x) => {
          const y = x < 300 ? 204 : x < 700 ? 174 : x < 1100 ? 149 : 209;
          return <rect key={x} x={x} y={y} width="14" height="6" rx="1.5" fill="#E0F2FE" />;
        })}
      </svg>

      <svg
        className="arctic-layer arctic-mountains-mid"
        viewBox="0 0 1440 360"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Mid-ground polar blue & ice brick ridge */}
        <path
          d="M0,285 H96 V225 H176 V185 H256 V235 H340 V285 H530 V230 H620 V175 H710 V230 H780 V275 H1040 V205 H1120 V150 H1220 V205 H1300 V255 H1440 V360 H0 Z"
          fill="#4B8BBE"
          opacity="0.76"
        />
        {/* Transparent cyan ice-brick facets */}
        <path
          d="M176,185 H256 V215 H176 Z M620,175 H710 V205 H620 Z M1120,150 H1220 V182 H1120 Z"
          fill="#FFFFFF"
        />
        <rect x="200" y="238" width="44" height="22" fill="#38BDF8" opacity="0.55" />
        <rect x="642" y="232" width="52" height="24" fill="#22D3EE" opacity="0.45" />
        <rect x="1146" y="210" width="54" height="26" fill="#38BDF8" opacity="0.52" />
      </svg>

      {/* 3. LEGO Arctic Research Station, Snow Trees & Explorer Minifigure */}
      <div className="arctic-basecamp-wrap">
        <svg
          className="arctic-basecamp-svg"
          viewBox="0 0 460 220"
          preserveAspectRatio="xMidYMax meet"
        >
          {/* Snowy LEGO baseplate foundation */}
          <rect x="24" y="192" width="412" height="16" rx="2" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <rect x="44" y="208" width="372" height="10" fill="#93C5FD" opacity="0.7" />

          {/* Tiny snow-covered LEGO pine tree (left of station) */}
          <g transform="translate(46, 114)">
            <rect x="20" y="64" width="12" height="14" fill="#78350F" />
            <rect x="4" y="50" width="44" height="14" rx="1" fill="#0F5132" />
            <rect x="10" y="36" width="32" height="14" rx="1" fill="#157347" />
            <rect x="16" y="22" width="20" height="14" rx="1" fill="#198754" />
            {/* Snow brick caps */}
            <rect x="4" y="46" width="44" height="5" fill="#FFFFFF" />
            <rect x="10" y="32" width="32" height="5" fill="#FFFFFF" />
            <rect x="16" y="18" width="20" height="5" fill="#FFFFFF" />
            <rect x="21" y="13" width="10" height="5" rx="1" fill="#FFFFFF" />
          </g>

          {/* Block-built Arctic Research Station */}
          <g transform="translate(122, 64)">
            {/* Communications antenna & rotating dish */}
            <rect x="158" y="4" width="6" height="34" fill="#64748B" />
            <circle cx="161" cy="4" r="4.5" className="station-beacon-led" />
            <path d="M132,20 C132,8 148,8 148,20 Z" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
            <rect x="137" y="20" width="6" height="16" fill="#0369A1" />

            {/* Top roof studs */}
            {[20, 44, 68, 92, 116, 140, 164, 188].map((x) => (
              <rect key={x} x={x} y="30" width="14" height="6" rx="1.5" fill="#0EA5E9" />
            ))}
            {/* Roof expedition orange/amber trim plate */}
            <rect x="12" y="36" width="196" height="12" rx="2" fill="#F97316" />
            <rect x="12" y="44" width="196" height="4" fill="#C2410C" opacity="0.55" />

            {/* Main white & ice-blue brick walls */}
            <rect x="18" y="48" width="184" height="62" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
            <rect x="18" y="88" width="184" height="22" fill="#0369A1" />
            {/* Subtle brick seam lines */}
            <line x1="18" y1="68" x2="202" y2="68" stroke="#E0F2FE" strokeWidth="2" />
            <line x1="78" y1="48" x2="78" y2="88" stroke="#E0F2FE" strokeWidth="2" />
            <line x1="142" y1="48" x2="142" y2="88" stroke="#E0F2FE" strokeWidth="2" />

            {/* Transparent cyan observation windows */}
            <rect x="30" y="56" width="38" height="24" rx="2" fill="#22D3EE" opacity="0.58" stroke="#0284C7" strokeWidth="2" />
            <rect x="90" y="56" width="42" height="24" rx="2" fill="#38BDF8" opacity="0.65" stroke="#0284C7" strokeWidth="2" />
            {/* Airlock door */}
            <rect x="154" y="58" width="32" height="52" rx="2" fill="#0F2942" />
            <rect x="160" y="65" width="20" height="16" rx="1" fill="#38BDF8" opacity="0.72" />

            {/* Baseplate foundation bricks */}
            <rect x="8" y="110" width="204" height="18" rx="2" fill="#0284C7" />
            <rect x="28" y="114" width="36" height="10" fill="#7DD3FC" opacity="0.5" />
            <rect x="88" y="114" width="44" height="10" fill="#7DD3FC" opacity="0.5" />
          </g>

          {/* LEGO Explorer Minifigure near station */}
          <g className="arctic-explorer-minifig" transform="translate(348, 128)">
            {/* Legs */}
            <rect x="6" y="42" width="10" height="22" rx="1.5" fill="#0F2942" />
            <rect x="18" y="42" width="10" height="22" rx="1.5" fill="#0369A1" />
            {/* Waist plate */}
            <rect x="5" y="38" width="24" height="5" rx="1" fill="#0B2545" />
            {/* Parka torso */}
            <path d="M4,18 H30 L32,38 H2 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.2" />
            <rect x="12" y="21" width="10" height="12" rx="1" fill="#38BDF8" />
            {/* Scanner arm */}
            <g className="minifig-scanner-arm">
              <rect x="-4" y="20" width="8" height="14" rx="2" fill="#FB923C" />
              <rect x="-8" y="29" width="7" height="5" rx="1" fill="#22D3EE" />
            </g>
            {/* Right arm */}
            <rect x="30" y="20" width="7" height="14" rx="2" fill="#FB923C" />
            {/* Head + Polar Helmet & Visor */}
            <rect x="9" y="6" width="16" height="12" rx="3" fill="#FDE68A" />
            <path d="M6,8 C6,0 28,0 28,8 V14 H24 V8 H10 V14 H6 Z" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.2" />
            <rect x="10" y="8" width="14" height="5" rx="1.5" fill="#0284C7" opacity="0.85" />
            {/* Top helmet stud */}
            <rect x="13" y="0" width="8" height="3.5" rx="1" fill="#E0F2FE" />
          </g>

          {/* Second snow-covered LEGO tree (right) */}
          <g transform="translate(392, 126)">
            <rect x="14" y="52" width="10" height="14" fill="#78350F" />
            <rect x="2" y="40" width="34" height="12" rx="1" fill="#0F5132" />
            <rect x="7" y="28" width="24" height="12" rx="1" fill="#157347" />
            <rect x="12" y="16" width="14" height="12" rx="1" fill="#198754" />
            <rect x="2" y="36" width="34" height="4" fill="#FFFFFF" />
            <rect x="7" y="24" width="24" height="4" fill="#FFFFFF" />
            <rect x="12" y="12" width="14" height="4" fill="#FFFFFF" />
          </g>
        </svg>
      </div>

      {/* 4. Frozen lake made from transparent blue bricks + LEGO snowy ground */}
      <svg
        className="arctic-layer arctic-terrain-front"
        viewBox="0 0 1440 200"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="arcticGroundFade" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#E0F2FE" />
            <stop offset="100%" stopColor="#EBF7FF" />
          </linearGradient>
        </defs>

        {/* Snow baseplate platform */}
        <path
          d="M0,108 H310 V124 H540 V102 H1440 V200 H0 Z"
          fill="url(#arcticGroundFade)"
        />

        {/* Frozen lake made from transparent blue LEGO bricks (left-center) */}
        <g>
          <rect x="280" y="114" width="76" height="22" rx="2" fill="#38BDF8" opacity="0.42" stroke="#BAE6FD" strokeWidth="1.5" />
          <rect x="358" y="114" width="84" height="22" rx="2" fill="#0EA5E9" opacity="0.32" stroke="#BAE6FD" strokeWidth="1.5" />
          <rect x="444" y="114" width="72" height="22" rx="2" fill="#22D3EE" opacity="0.38" stroke="#BAE6FD" strokeWidth="1.5" />
          <rect x="316" y="136" width="90" height="20" rx="2" fill="#7DD3FC" opacity="0.46" stroke="#E0F2FE" strokeWidth="1.5" />
          <rect x="408" y="136" width="82" height="20" rx="2" fill="#38BDF8" opacity="0.36" stroke="#E0F2FE" strokeWidth="1.5" />
          {/* Ice-brick studs */}
          {[298, 326, 376, 408, 464, 492].map((x) => (
            <rect key={x} x={x} y="109" width="14" height="5" rx="1" fill="#7DD3FC" opacity="0.75" />
          ))}
        </g>

        {/* LEGO studs along snowy terrain crest */}
        {TERRAIN_STUDS.map((x) => {
          const y = x < 300 ? 102 : 96;
          return (
            <rect
              key={x}
              x={x}
              y={y}
              width="18"
              height="6"
              rx="1.5"
              fill="#CFE8FA"
              stroke="#FFFFFF"
              strokeWidth="0.8"
            />
          );
        })}

        {/* Crisp brick bevel line */}
        <line x1="0" y1="108" x2="310" y2="108" stroke="#BAE6FD" strokeWidth="2" />
        <line x1="540" y1="102" x2="1440" y2="102" stroke="#BAE6FD" strokeWidth="2" />
      </svg>

      {/* 5. Signature LEGO Arctic Expedition Vehicle */}
      <div className="arctic-rover-track">
        <div className="arctic-rover-mover">
          {/* Snow puffs trailing behind vehicle */}
          <span className="rover-snow-puff rover-snow-puff--1" />
          <span className="rover-snow-puff rover-snow-puff--2" />
          <span className="rover-snow-puff rover-snow-puff--3" />

          <svg
            className="arctic-rover-svg"
            viewBox="0 0 210 96"
            preserveAspectRatio="xMidYMid meet"
          >
            <g className="rover-chassis-bounce">
              {/* Roof radar & searchlight brick */}
              <rect x="52" y="8" width="14" height="6" rx="1.5" fill="#F97316" />
              <rect x="55" y="14" width="8" height="10" fill="#64748B" />
              <rect x="92" y="18" width="14" height="6" rx="1.5" fill="#0284C7" />
              <rect x="112" y="18" width="14" height="6" rx="1.5" fill="#0284C7" />
              <rect x="134" y="20" width="12" height="5" rx="1" fill="#38BDF8" />

              {/* Cargo equipment module (rear) */}
              <rect x="22" y="28" width="66" height="32" rx="2" fill="#0369A1" stroke="#0B2545" strokeWidth="1.5" />
              <rect x="28" y="34" width="22" height="16" rx="1.5" fill="#E0F2FE" />
              <rect x="56" y="34" width="24" height="16" rx="1.5" fill="#F97316" />
              {[28, 48, 68].map((x) => (
                <rect key={x} x={x} y="23" width="12" height="5" rx="1" fill="#38BDF8" />
              ))}

              {/* Main white cab & translucent cyan cockpit */}
              <path
                d="M90,24 H146 L174,44 V60 H90 Z"
                fill="#FFFFFF"
                stroke="#93C5FD"
                strokeWidth="1.8"
              />
              <polygon
                points="142,28 168,45 142,45"
                fill="#22D3EE"
                opacity="0.72"
                stroke="#0284C7"
                strokeWidth="1.5"
              />
              {/* Headlight brick */}
              <rect x="172" y="48" width="7" height="9" rx="1.5" fill="#FDE047" />
              <polygon points="179,48 206,40 206,62 179,57" fill="#FEF08A" opacity="0.28" />

              {/* Polar blue heavy chassis beam */}
              <rect x="16" y="58" width="166" height="12" rx="2" fill="#0F2942" />
              <rect x="24" y="61" width="150" height="4" fill="#38BDF8" opacity="0.45" />
            </g>

            {/* 3 Rotating treaded LEGO wheels */}
            {[42, 98, 152].map((cx) => (
              <g key={cx} className="rover-wheel" style={{ transformOrigin: `${cx}px 74px` }}>
                <circle cx={cx} cy="74" r="16" fill="#0F172A" stroke="#334155" strokeWidth="3" />
                <circle cx={cx} cy="74" r="9" fill="#0EA5E9" />
                <circle cx={cx} cy="74" r="3.5" fill="#FFFFFF" />
                {/* Tread spokes so rotation is clearly visible */}
                <line x1={cx - 14} y1="74" x2={cx + 14} y2="74" stroke="#E0F2FE" strokeWidth="2" opacity="0.6" />
                <line x1={cx} y1="60" x2={cx} y2="88" stroke="#E0F2FE" strokeWidth="2" opacity="0.6" />
              </g>
            ))}
          </svg>
        </div>
      </div>
    </div>
  );
}

