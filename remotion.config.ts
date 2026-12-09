import { Config } from "@remotion/cli/config";

// Required for stable Three.js rendering in headless Chromium.
Config.setChromiumOpenGlRenderer("angle");
