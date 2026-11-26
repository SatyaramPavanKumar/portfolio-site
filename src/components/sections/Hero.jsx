import profileimage from "../../assets/7.png";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion"; // Motion import add chesam[cite: 1]
import "../../styles/hero.css";

// 1. START_DATE ni Component Bayata declare cheyali (Static Reference)[cite: 1]
const START_DATE = new Date("2022-06-06T10:56:01");

export default function Hero() {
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

    // Helper function to calculate exact difference[cite: 1]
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

    // Ramp-up animation (ease-in effect)[cite: 1]
    rampInterval = setInterval(() => {
      current.years = Math.min(current.years + 1, target.years);
      current.months = Math.min(current.months + 1, target.months);
      current.days = Math.min(current.days + 1, target.days);
      current.hours = Math.min(current.hours + 2, target.hours);
      current.minutes = Math.min(current.minutes + 5, target.minutes);
      current.seconds = Math.min(current.seconds + 10, target.seconds);

      setExperience({ ...current });

      // Target reach ayyaka normal 1 second ticking interval start chestham[cite: 1]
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

    // 2. Memory leaks lekunda Intervals clear chese Cleanup Function[cite: 1]
    return () => {
      if (rampInterval) clearInterval(rampInterval);
      if (tickInterval) clearInterval(tickInterval);
    };
  }, []); // 3. START_DATE bayata undhi kabatti empty [] Dependency array pettina bug raadhu![cite: 1]

  return (
    <motion.section
      id="hero"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "120px 40px 60px",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        color: "#60a5fa",
        gap: "40px",
      }}
    >
      <div style={{ maxWidth: "600px", width: "100%", flex: 1 }}>
        <h1 style={{ fontSize: "clamp(36px, 8vw, 64px)", marginBottom: "20px", lineHeight: "1.1", color: "#FFFFFF" }}>
          Hi, I'm Satyaram Pavan Kumar Pothina
        </h1>

        <h2 style={{ fontSize: "clamp(20px, 5vw, 32px)", marginBottom: "20px", lineHeight: "1.3", color: "#FFFFFF" }}>
          Senior .NET Full Stack Developer
        </h2>

        <div style={{ fontSize: "clamp(16px, 4vw, 20px)", lineHeight: "1.8", fontFamily: "monospace", color: "#00ffcc" }}>
          <h2 style={{ color: "#00ffcc", display: "inline" }}>
            {experience.years}y {experience.months}m {experience.days}d {experience.hours}h {experience.minutes}m {experience.seconds}s
          </h2>{" "}
          of building scalable enterprise applications, APIs, workflow systems and real-time business solutions.
        </div>

        <div className="buttonContainer" style={{ marginTop: "20px" }}>
          <button
           id="btnViewExperience"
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
            href="/pavan_resume_2026_nov.pdf"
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

      <img
        src={profileimage}
        alt="pavan profile"
        style={{
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
          width: "100%",
          maxWidth: "350px",
          height: "auto",
        }}
      />
    </motion.section>
  );
}