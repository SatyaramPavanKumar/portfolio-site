import { useState, useEffect } from "react";
import { THEME_IDS } from "../themes/themeConfig";

const istHourFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  hour12: false,
});

const istClockFormatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function getCurrentISTHour(date = new Date()) {
  const rawHour = istHourFormatter.format(date);
  const parsed = Number.parseInt(rawHour, 10);
  // Normalize 24 -> 0 in environments where midnight formats as "24"
  return Number.isNaN(parsed) ? 0 : parsed % 24;
}

export function resolveThemeForISTHour(hour) {
  if (hour >= 6 && hour <= 13) {
    return THEME_IDS.GOLDEN;
  }
  if (hour >= 14 && hour <= 21) {
    return THEME_IDS.ARCTIC;
  }
  // Midnight wrap-around: 22:00 – 23:59 and 00:00 – 05:59
  return THEME_IDS.DOOMSDAY;
}

export function getISTSnapshot(date = new Date()) {
  const hour = getCurrentISTHour(date);
  return {
    istHour: hour,
    istTheme: resolveThemeForISTHour(hour),
    istTimeLabel: `${istClockFormatter.format(date)} IST`,
  };
}

export function useTimeTheme() {
  const [snapshot, setSnapshot] = useState(() => getISTSnapshot());

  useEffect(() => {
    const syncISTTheme = () => {
      setSnapshot(getISTSnapshot());
    };

    syncISTTheme();
    const intervalId = setInterval(syncISTTheme, 60_000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return snapshot;
}
