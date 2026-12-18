export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

function normalizePostcssconfigText(value, fallback = "") {
  if (value === null || value === undefined) return fallback;
  const trimmed = String(value).trim();
  return trimmed.length > 0 ? trimmed : fallback;
}
