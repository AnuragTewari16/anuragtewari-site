// craco.config.js
const path = require("path");

// The Impressum address is set in Vercel as IMPRESSUM_ADDRESS, because this repository is public.
if (process.env.VERCEL_ENV === "production" && !process.env.IMPRESSUM_ADDRESS) {
  throw new Error("The Impressum has no address. Set IMPRESSUM_ADDRESS in Vercel before going live.");
}
process.env.REACT_APP_IMPRESSUM_ADDRESS = process.env.IMPRESSUM_ADDRESS || "";

module.exports = {
  webpack: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
    configure: (webpackConfig) => {
      webpackConfig.watchOptions = {
        ...webpackConfig.watchOptions,
        ignored: [
          '**/node_modules/**',
          '**/.git/**',
          '**/build/**',
          '**/dist/**',
          '**/coverage/**',
          '**/public/**',
        ],
      };
      return webpackConfig;
    },
  },
};
