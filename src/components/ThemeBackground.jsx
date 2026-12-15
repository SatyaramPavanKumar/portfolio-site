import { useTheme } from "../hooks/useTheme";
import { THEME_IDS } from "../themes/themeConfig";
import "../styles/themeAnimations.css";

// Capped static particle configs for smooth 60fps mobile performance
const GOLDEN_PARTICLES = [
  { left: "6%", size: 6, delay: "0s", duration: "14s", drift: "18px" },
  { left: "14%", size: 4, delay: "-4s", duration: "18s", drift: "-14px" },
  { left: "22%", size: 8, delay: "-8s", duration: "16s", drift: "22px" },
  { left: "31%", size: 5, delay: "-2s", duration: "15s", drift: "-18px" },
  { left: "40%", size: 7, delay: "-10s", duration: "19s", drift: "14px" },
  { left: "49%", size: 4, delay: "-6s", duration: "13s", drift: "-12px" },
  { left: "58%", size: 9, delay: "-1s", duration: "20s", drift: "20px" },
  { left: "67%", size: 5, delay: "-12s", duration: "16s", drift: "-16px" },
  { left: "76%", size: 6, delay: "-5s", duration: "17s", drift: "15px" },
  { left: "84%", size: 4, delay: "-9s", duration: "14s", drift: "-20px" },
  { left: "91%", size: 7, delay: "-3s", duration: "18s", drift: "12px" },
  { left: "96%", size: 5, delay: "-7s", duration: "15s", drift: "-10px" },
];

const ARCTIC_FLAKES = [
  { left: "4%", size: 5, delay: "0s", duration: "12s", drift: "16px" },
  { left: "10%", size: 3, delay: "-3s", duration: "15s", drift: "-12px" },
  { left: "17%", size: 6, delay: "-7s", duration: "13s", drift: "20px" },
  { left: "24%", size: 4, delay: "-1s", duration: "16s", drift: "-18px" },
  { left: "31%", size: 5, delay: "-9s", duration: "14s", drift: "14px" },
  { left: "38%", size: 3, delay: "-5s", duration: "17s", drift: "-10px" },
  { left: "45%", size: 6, delay: "-11s", duration: "12s", drift: "18px" },
  { left: "52%", size: 4, delay: "-2s", duration: "15s", drift: "-16px" },
  { left: "59%", size: 5, delay: "-8s", duration: "13s", drift: "12px" },
  { left: "66%", size: 4, delay: "-4s", duration: "16s", drift: "-14px" },
  { left: "73%", size: 6, delay: "-6s", duration: "14s", drift: "16px" },
  { left: "80%", size: 3, delay: "-10s", duration: "18s", drift: "-12px" },
  { left: "87%", size: 5, delay: "-1.5s", duration: "13s", drift: "14px" },
  { left: "94%", size: 4, delay: "-7.5s", duration: "15s", drift: "-16px" },
];

const MATRIX_STREAMS = [
  { left: "3%", delay: "0s", duration: "14s", text: "01 NET CORE API 10 01" },
  { left: "10%", delay: "-5s", duration: "17s", text: "C# JWT 01 11 SQL 00" },
  { left: "18%", delay: "-9s", duration: "15s", text: "10 OAUTH2 01 RBAC 11" },
  { left: "26%", delay: "-2s", duration: "18s", text: "EF CORE 01 10 ASP 01" },
  { left: "34%", delay: "-11s", duration: "13s", text: "01 SIGNALR 10 01 11" },
  { left: "43%", delay: "-4s", duration: "16s", text: "IIS 10 01 OWASP 00 10" },
  { left: "52%", delay: "-8s", duration: "19s", text: "01 REST SOAP 11 01 10" },
  { left: "61%", delay: "-1s", duration: "14s", text: "LINQ 10 01 GRAPHQL 11" },
  { left: "70%", delay: "-7s", duration: "17s", text: "01 MSSQL 10 01 11 00" },
  { left: "79%", delay: "-3s", duration: "15s", text: "AZURE 01 10 REACT 01" },
  { left: "88%", delay: "-10s", duration: "16s", text: "10 01 PROTOCOL 11 01" },
  { left: "95%", delay: "-6s", duration: "18s", text: "01 11 SYS 00 10 01" },
];

export default function ThemeBackground() {
  const { activeThemeId } = useTheme();

  return (
    <div className={`theme-bg theme-bg--${activeThemeId}`} aria-hidden="true">
      <div className="theme-bg-gradient" />

      {activeThemeId === THEME_IDS.GOLDEN && (
        <>
          <div className="golden-sun-glow" />
          <div className="desert-wind-veil" />
          <div className="particle-layer">
            {GOLDEN_PARTICLES.map((p, index) => (
              <span
                key={index}
                className="golden-particle"
                style={{
                  left: p.left,
                  width: `${p.size}px`,
                  height: `${p.size}px`,
                  animationDelay: p.delay,
                  animationDuration: p.duration,
                  "--drift": p.drift,
                }}
              />
            ))}
          </div>
        </>
      )}

      {activeThemeId === THEME_IDS.ARCTIC && (
        <>
          <div className="arctic-aurora-glow" />
          <div className="arctic-snowstorm-gust" />
          <div className="particle-layer">
            {ARCTIC_FLAKES.map((flake, index) => (
              <span
                key={index}
                className={`arctic-flake ${index % 3 === 0 ? "is-lego-crystal" : ""}`}
                style={{
                  left: flake.left,
                  width: `${index % 3 === 0 ? flake.size + 4 : flake.size}px`,
                  height: `${index % 3 === 0 ? flake.size + 4 : flake.size}px`,
                  animationDelay: flake.delay,
                  animationDuration: flake.duration,
                  "--drift": flake.drift,
                }}
              />
            ))}
          </div>
        </>
      )}

      {activeThemeId === THEME_IDS.DOOMSDAY && (
        <>
          <div className="doomsday-fog" />
          <div className="matrix-layer">
            {MATRIX_STREAMS.map((stream, index) => (
              <span
                key={index}
                className="matrix-stream"
                style={{
                  left: stream.left,
                  animationDelay: stream.delay,
                  animationDuration: stream.duration,
                }}
              >
                {stream.text}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
