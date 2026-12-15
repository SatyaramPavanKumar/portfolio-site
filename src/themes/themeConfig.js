export const THEME_STORAGE_KEY = "portfolio-theme-override";

export const THEME_IDS = {
  GOLDEN: "golden",
  ARCTIC: "arctic",
  DOOMSDAY: "doomsday",
};

export const THEME_CONFIG = {
  [THEME_IDS.GOLDEN]: {
    id: THEME_IDS.GOLDEN,
    name: "Arrakis Sands",
    shortName: "Golden",
    scheduleLabel: "06:00 – 13:59 IST",
    statusLabel: "ARRAKIS HORIZON // DESERT PROTOCOL",
    palette: {
      bgMain: "#1A100A",
      bgSecondary: "#26170E",
      card: "#2B190F",
      primary: "#E5A94C",
      accent: "#F28522",
      heading: "#FAF0E1",
      body: "#E2CEB5",
      border: "#633D22",
    },
  },
  [THEME_IDS.ARCTIC]: {
    id: THEME_IDS.ARCTIC,
    name: "LEGO Arctic Expedition",
    shortName: "Arctic",
    scheduleLabel: "14:00 – 21:59 IST",
    statusLabel: "ARCTIC EXPEDITION // BASE CAMP ALPHA",
    palette: {
      bgMain: "#EBF7FF",
      bgSecondary: "#D6EEFF",
      card: "#FFFFFF",
      primary: "#0EA5E9",
      accent: "#0369A1",
      heading: "#0B2545",
      body: "#334E68",
      border: "#93D5FA",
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
