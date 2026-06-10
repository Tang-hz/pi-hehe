// Preload script for pi hehe desktop app
// Currently minimal - pi-web runs entirely in the renderer via web APIs.
// Add IPC bridges here if desktop-specific features are needed later.

const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("piDesktop", {
  isDesktop: true,
  platform: process.platform,
});
