import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Higher quality H.264 output
Config.setCodec("h264");
Config.setCrf(16);
// WebGL / heavy compositing renders more reliably with angle
Config.setChromiumOpenGlRenderer("angle");

// Use the pre-installed Chromium headless shell (egress to remotion.media is blocked).
const preinstalled = process.env.REMOTION_BROWSER_EXECUTABLE;
if (preinstalled) {
  Config.setBrowserExecutable(preinstalled);
}
