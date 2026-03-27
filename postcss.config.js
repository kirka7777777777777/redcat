module.exports = {
  plugins: {
    "postcss-preset-env": {
      stage: 3,
      autoprefixer: {
        overrideBrowserslist: ["> 1%", "last 2 versions", "not dead", "Firefox ESR", "not ie 11"],
      },
      features: {
        "custom-properties": {
          preserve: true,
        },
        "nesting-rules": true,
        "focus-visible-pseudo-class": true,
        "focus-within-pseudo-class": true,
      },
    },
  },
};
