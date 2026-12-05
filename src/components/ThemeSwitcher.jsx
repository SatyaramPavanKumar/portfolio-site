import { useTheme } from "../hooks/useTheme";
import { THEME_CONFIG, THEME_IDS } from "../themes/themeConfig";

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function SnowflakeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
      <path d="M9 4l3 3 3-3M9 20l3-3 3 3M4 9l3 3-3 3M20 9l-3 3 3 3" />
    </svg>
  );
}

function TerminalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

function AutoIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <polyline points="12 7 12 12 15.5 14" />
    </svg>
  );
}

const THEME_OPTIONS = [
  {
    id: THEME_IDS.GOLDEN,
    label: "Golden",
    fullName: THEME_CONFIG[THEME_IDS.GOLDEN].name,
    schedule: THEME_CONFIG[THEME_IDS.GOLDEN].scheduleLabel,
    renderIcon: () => <SunIcon />,
  },
  {
    id: THEME_IDS.ARCTIC,
    label: "Arctic",
    fullName: THEME_CONFIG[THEME_IDS.ARCTIC].name,
    schedule: THEME_CONFIG[THEME_IDS.ARCTIC].scheduleLabel,
    renderIcon: () => <SnowflakeIcon />,
  },
  {
    id: THEME_IDS.DOOMSDAY,
    label: "Doomsday",
    fullName: THEME_CONFIG[THEME_IDS.DOOMSDAY].name,
    schedule: THEME_CONFIG[THEME_IDS.DOOMSDAY].scheduleLabel,
    renderIcon: () => <TerminalIcon />,
  },
];

export default function ThemeSwitcher() {
  const { mode, activeThemeId, istTheme, istTimeLabel, isAuto, setThemeMode } = useTheme();
  const autoThemeName = THEME_CONFIG[istTheme]?.name || "Auto";

  return (
    <div className="theme-switcher" role="group" aria-label="Theme selector">
      {THEME_OPTIONS.map(({ id, label, fullName, schedule, renderIcon }) => {
        const isSelected = !isAuto && mode === id;
        const isActiveInAuto = isAuto && activeThemeId === id;

        return (
          <button
            key={id}
            type="button"
            className={`theme-btn ${isSelected ? "is-selected" : ""} ${isActiveInAuto ? "is-auto-active" : ""}`}
            onClick={() => setThemeMode(id)}
            aria-pressed={isSelected}
            aria-label={`${fullName} (${schedule})`}
            title={`${fullName} (${schedule})`}
          >
            {renderIcon()}
            <span className="theme-btn-label">{label}</span>
          </button>
        );
      })}

      <button
        type="button"
        className={`theme-btn theme-btn-auto ${isAuto ? "is-selected" : ""}`}
        onClick={() => setThemeMode("auto")}
        aria-pressed={isAuto}
        aria-label={`Auto IST theme (currently ${autoThemeName} at ${istTimeLabel})`}
        title={`Auto IST Schedule (${istTimeLabel} → ${autoThemeName})`}
      >
        <AutoIcon />
        <span className="theme-btn-label">AUTO</span>
      </button>
    </div>
  );
}
