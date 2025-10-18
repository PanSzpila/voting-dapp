const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack(config) {
    config.resolve.alias["@project/anchor"] = path.resolve(
      __dirname,
      "anchor/src"
    );
    return config;
  },
};

module.exports = nextConfig;
