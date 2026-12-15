import { useState, useEffect } from "react";
import { motion as Motion } from "framer-motion";
import profileimage from "../../assets/7.png";
import { useTheme } from "../../hooks/useTheme";
import { THEME_IDS } from "../../themes/themeConfig";
import GoldenDesertScene from "../GoldenDesertScene";
import ArcticExpeditionScene from "../ArcticExpeditionScene";
import "../../styles/hero.css";

const START_DATE = new Date("2022-06-06T10:56:01");

export default function Hero() {
  const { activeThemeId, theme, isAuto, istTimeLabel } = useTheme();
  const isGolden = activeThemeId === THEME_IDS.GOLDEN;
  const isArctic = activeThemeId === THEME_IDS.ARCTIC;
  const isDoomsday = activeThemeId === THEME_IDS.DOOMSDAY;

  const [experience, setExperience] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    let rampInterval = null;
    let tickInterval = null;

    const getCalculatedExperience = (now) => {
      const diff = now - START_DATE;
      return {
        years: Math.floor(diff / (1000 * 60 * 60 * 24 * 365)),
        months: Math.floor(diff / (1000 * 60 * 60 * 24 * 30)) % 12,
        days: Math.floor(diff / (1000 * 60 * 60 * 24)) % 30,
        hours: Math.floor(diff / (1000 * 60 * 60)) % 24,
        minutes: Math.floor(diff / (1000 * 60)) % 60,
        seconds: Math.floor(diff / 1000) % 60,
      };
    };

    const target = getCalculatedExperience(new Date());
    let current = { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };

    rampInterval = setInterval(() => {
      current.years = Math.min(current.years + 1, target.years);
      current.months = Math.min(current.months + 1, target.months);
      current.days = Math.min(current.days + 1, target.days);
      current.hours = Math.min(current.hours + 2, target.hours);
      current.minutes = Math.min(current.minutes + 5, target.minutes);
      current.seconds = Math.min(current.seconds + 10, target.seconds);

      setExperience({ ...current });

      if (
        current.years === target.years &&
        current.months === target.months &&
        current.days === target.days &&
        current.hours === target.hours &&
        current.minutes === target.minutes &&
        current.seconds === target.seconds
      ) {
        clearInterval(rampInterval);

        tickInterval = setInterval(() => {
          setExperience(getCalculatedExperience(new Date()));
        }, 1000);
      }
    }, 150);

    return () => {
      if (rampInterval) clearInterval(rampInterval);
      if (tickInterval) clearInterval(tickInterval);
    };
  }, []);

  return (
    <Motion.section
      id="hero"
      className={`hero-section ${isGolden ? "is-golden" : ""} ${isArctic ? "is-arctic" : ""}`}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {isGolden && <GoldenDesertScene />}
      {isArctic && <ArcticExpeditionScene />}

      <div className="hero-content">
        <div className={`hero-status-pill ${isDoomsday ? "is-doomsday" : ""}`}>
          <span className="hero-status-dot" aria-hidden="true" />
          <span>
            {theme.statusLabel}
            {isAuto ? ` · ${istTimeLabel}` : " · MANUAL"}
          </span>
        </div>

        <h1 className="hero-heading">
          Hi, I&apos;m Satyaram Pavan Kumar Pothina
          {isDoomsday && <span className="terminal-cursor" aria-hidden="true" />}
        </h1>

        <h2 className="hero-role">.NET Full Stack Developer</h2>

        <div className="hero-timer-block">
          <span className="hero-timer-value">
            {experience.years}y {experience.months}m {experience.days}d{" "}
            {experience.hours}h {experience.minutes}m {experience.seconds}s
          </span>{" "}
          of designing, developing, and maintaining enterprise web applications,
          workflow systems, and secure APIs for government and defence
          organizations.
        </div>

        <div className="buttonContainer">
          <button
            id="btnViewExperience"
            type="button"
            className="buttonStyle"
            onClick={() => {
              document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View Experience
          </button>

          <a
            id="resumeLink"
            className="linkButtonStyle"
            href="/Satyaram_Pavan_Kumar_Pothina_26Nov.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume
          </a>

          <a
            id="pfHistoryLink"
            href="/pavan_pf_history_epfo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="linkButtonStyle"
          >
            View PF History
          </a>
        </div>
      </div>

      <div className="hero-image-wrap">
        <img src={profileimage} alt="Satyaram Pavan Kumar Pothina" className="hero-profile-img" />
      </div>
    </Motion.section>
  );
}
