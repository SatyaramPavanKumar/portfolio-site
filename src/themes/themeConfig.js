export const THEME_STORAGE_KEY = "portfolio-theme-override";

export const THEME_IDS = {
  GOLDEN: "golden",
  ARCTIC: "arctic",
  DOOMSDAY: "doomsday",
};

export const THEME_CONFIG = {
  [THEME_IDS.GOLDEN]: {
    id: THEME_IDS.GOLDEN,
    name: "Golden Horizon",
    shortName: "Golden",
    scheduleLabel: "06:00 – 13:59 IST",
    statusLabel: "SOLAR HORIZON // MORNING MODE",
    palette: {
      bgMain: "#FFF8ED",
      bgSecondary: "#FFE8C2",
      card: "#FFFFFF",
      primary: "#FF9F43",
      accent: "#E76F00",
      heading: "#292524",
      body: "#57534E",
      border: "#F5D7A6",
    },
  },
  [THEME_IDS.ARCTIC]: {
    id: THEME_IDS.ARCTIC,
    name: "Arctic Frost",
    shortName: "Arctic",
    scheduleLabel: "14:00 – 21:59 IST",
    statusLabel: "ARCTIC FROST // AFTERNOON MODE",
    palette: {
      bgMain: "#F0F9FF",
      bgSecondary: "#DFF3FF",
      card: "#FFFFFF",
      primary: "#38BDF8",
      accent: "#0284C7",
      heading: "#0F2942",
      body: "#475569",
      border: "#BAE6FD",
    },
  },
  [THEME_IDS.DOOMSDAY]: {
    id: THEME_IDS.DOOMSDAY,
    name: "Doomsday Protocol",
    shortName: "Doomsday",
    scheduleLabel: "22:00 – 05:59 IST",
    statusLabel: "SYSTEM ONLINE // DOOMSDAY PROTOCOL",
    palette: {
      bgMain: "#050807",
      bgSecondary: "#0B1510",
      card: "#101A13",
      primary: "#39FF14",
      accent: "#00C853",
      heading: "#B6FFB0",
      body: "#A3B8A5",
      border: "#1D4028",
    },
  },
};

export const THEME_LIST = [
  THEME_CONFIG[THEME_IDS.GOLDEN],
  THEME_CONFIG[THEME_IDS.ARCTIC],
  THEME_CONFIG[THEME_IDS.DOOMSDAY],
];

export function isValidThemeId(value) {
  return Boolean(value && Object.prototype.hasOwnProperty.call(THEME_CONFIG, value));
}
