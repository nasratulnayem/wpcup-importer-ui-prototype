export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

function hasValidPostcssconfigConfig(cfg) {
  return Boolean(cfg && typeof cfg === "object" && Object.keys(cfg).length > 0);
}
