import "../styles/goldenDesert.css";

export default function GoldenDesertScene() {
  return (
    <div className="desert-stage" aria-hidden="true">
      {/* 1. Cinematic Arrakis sky, atmospheric haze, and desert sun */}
      <div className="desert-sky-backdrop" />
      <div className="desert-sun-halo" />
      <div className="desert-sun-core" />
      <div className="desert-horizon-haze" />

      {/* 2. Far hazy dune ridge */}
      <svg
        className="desert-layer desert-dunes-far"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="farDuneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8C3E16" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#4F220D" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#2B1409" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M0,255 C210,175 390,220 590,248 C800,278 960,155 1190,192 C1310,210 1390,232 1440,218 L1440,420 L0,420 Z"
          fill="url(#farDuneGrad)"
        />
      </svg>

      {/* 3. Giant Sandworm emerging from behind the distant dunes */}
      <div className="sandworm-horizon-clip">
        <div className="sandworm-breach-rig">
          <svg
            className="sandworm-svg"
            viewBox="0 0 900 640"
            preserveAspectRatio="xMidYMax meet"
          >
            <defs>
              <linearGradient id="wormBodyGrad" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stopColor="#4C2612" />
                <stop offset="35%" stopColor="#2D150A" />
                <stop offset="78%" stopColor="#1B0C05" />
                <stop offset="100%" stopColor="#110703" />
              </linearGradient>
              <linearGradient id="wormRimGrad" x1="0%" y1="0%" x2="100%" y2="40%">
                <stop offset="0%" stopColor="#E5A94C" stopOpacity="0.55" />
                <stop offset="50%" stopColor="#F28522" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#633D22" stopOpacity="0.06" />
              </linearGradient>
              <radialGradient id="wormMawVoid" cx="48%" cy="48%" r="52%">
                <stop offset="0%" stopColor="#050201" />
                <stop offset="58%" stopColor="#120703" />
                <stop offset="86%" stopColor="#3B1C0C" />
                <stop offset="100%" stopColor="#7C411D" />
              </radialGradient>
            </defs>

            <g className="sandworm-organic-flex">
              {/* Atmospheric silhouette glow behind crest */}
              <path
                d="M175,650 C175,455 245,235 415,155 C555,90 695,148 755,340 C782,428 792,545 796,650 L585,650 C575,520 555,405 510,348 C465,292 395,318 355,418 C328,488 318,575 316,650 Z"
                fill="url(#wormBodyGrad)"
              />

              {/* Segmented dermal armor ridges (annuli) */}
              <g fill="none" strokeLinecap="round">
                <path d="M188,580 Q248,552 318,575" stroke="#120703" strokeWidth="10" opacity="0.72" />
                <path d="M196,530 Q262,500 330,526" stroke="#6E3919" strokeWidth="3.5" opacity="0.45" />
                <path d="M210,478 Q280,444 348,472" stroke="#120703" strokeWidth="11" opacity="0.72" />
                <path d="M228,425 Q302,388 370,420" stroke="#7A411E" strokeWidth="3.5" opacity="0.48" />
                <path d="M252,372 Q328,332 395,372" stroke="#120703" strokeWidth="11" opacity="0.72" />
                <path d="M280,322 Q360,280 426,328" stroke="#8C4B22" strokeWidth="3.5" opacity="0.5" />
                <path d="M316,274 Q395,230 462,292" stroke="#120703" strokeWidth="11" opacity="0.7" />
                <path d="M358,232 Q438,188 502,262" stroke="#A65A28" strokeWidth="3.5" opacity="0.52" />
                <path d="M406,196 Q486,158 544,244" stroke="#120703" strokeWidth="10" opacity="0.68" />
                <path d="M460,172 Q536,144 584,242" stroke="#BA6B32" strokeWidth="3.2" opacity="0.5" />
                <path d="M518,162 Q584,148 622,258" stroke="#120703" strokeWidth="9.5" opacity="0.68" />
                <path d="M576,170 Q636,174 666,288" stroke="#C87A3B" strokeWidth="3" opacity="0.46" />
                <path d="M628,194 Q686,216 708,332" stroke="#120703" strokeWidth="9" opacity="0.65" />
                <path d="M672,236 Q724,274 742,386" stroke="#A65A28" strokeWidth="2.8" opacity="0.4" />
                <path d="M708,292 Q754,344 766,456" stroke="#120703" strokeWidth="9" opacity="0.62" />
                <path d="M736,362 Q774,424 782,535" stroke="#7A411E" strokeWidth="2.5" opacity="0.35" />
              </g>

              {/* Sunlit dorsal rim highlight */}
              <path
                d="M178,610 C182,425 256,225 420,152 C558,92 692,150 752,338"
                fill="none"
                stroke="url(#wormRimGrad)"
                strokeWidth="6"
                strokeLinecap="round"
              />

              {/* Ringed circular maw silhouette at the forward crest */}
              <g transform="translate(650, 224) rotate(24)">
                <ellipse cx="0" cy="0" rx="54" ry="70" fill="#210F07" stroke="#8C4B22" strokeWidth="3" opacity="0.92" />
                <ellipse cx="2" cy="0" rx="43" ry="57" fill="url(#wormMawVoid)" />
                {/* Subtle radial baleen/sensory folds */}
                <g stroke="#5C2D14" strokeWidth="2" opacity="0.6">
                  <line x1="2" y1="-55" x2="2" y2="-32" />
                  <line x1="2" y1="32" x2="2" y2="55" />
                  <line x1="-38" y1="0" x2="-20" y2="0" />
                  <line x1="22" y1="0" x2="42" y2="0" />
                  <line x1="-26" y1="-38" x2="-13" y2="-20" />
                  <line x1="30" y1="-38" x2="17" y2="-20" />
                  <line x1="-26" y1="38" x2="-13" y2="20" />
                  <line x1="30" y1="38" x2="17" y2="20" />
                </g>
              </g>
            </g>
          </svg>
        </div>

        {/* 4. Sand displacement & dust plumes synchronized with worm breach */}
        <div className="sand-plume sand-plume--left" />
        <div className="sand-plume sand-plume--right" />
        <div className="sand-spray-crest" />
      </div>

      {/* 5. Mid-ground sunlit dunes (occludes base of sandworm) */}
      <svg
        className="desert-layer desert-dunes-mid"
        viewBox="0 0 1440 360"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="midDuneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#682E12" />
            <stop offset="35%" stopColor="#3B1A0B" />
            <stop offset="100%" stopColor="#211008" />
          </linearGradient>
          <linearGradient id="midRidgeHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E5A94C" stopOpacity="0.16" />
            <stop offset="45%" stopColor="#F28522" stopOpacity="0.45" />
            <stop offset="80%" stopColor="#E5A94C" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#C85A17" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M0,185 C190,145 340,198 540,164 C760,126 930,198 1140,152 C1270,124 1365,142 1440,162 L1440,360 L0,360 Z"
          fill="url(#midDuneGrad)"
        />
        <path
          d="M0,185 C190,145 340,198 540,164 C760,126 930,198 1140,152 C1270,124 1365,142 1440,162"
          fill="none"
          stroke="url(#midRidgeHighlight)"
          strokeWidth="3"
        />
      </svg>

      {/* 6. Wind-driven sand wisps gliding across dune crests */}
      <div className="dune-wind-band dune-wind-band--1" />
      <div className="dune-wind-band dune-wind-band--2" />

      {/* 7. Foreground deep-sand dune seamlessly blending into --bg-main */}
      <svg
        className="desert-layer desert-dunes-front"
        viewBox="0 0 1440 280"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="frontDuneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#32180C" />
            <stop offset="50%" stopColor="#221209" />
            <stop offset="100%" stopColor="#1A100A" />
          </linearGradient>
        </defs>
        <path
          d="M0,132 C240,180 430,86 710,128 C980,168 1185,96 1440,138 L1440,280 L0,280 Z"
          fill="url(#frontDuneGrad)"
        />
        <path
          d="M0,132 C240,180 430,86 710,128 C980,168 1185,96 1440,138"
          fill="none"
          stroke="rgba(229, 169, 76, 0.24)"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

