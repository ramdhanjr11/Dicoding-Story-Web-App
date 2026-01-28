import "../styles/styles.css";

import App from "./pages/app";
import { registerSW } from "virtual:pwa-register";

const updateSW = registerSW({
  immediate: false,
  onNeedRefresh() {
    console.log("PWA update available");
  },

  onOfflineReady() {
    console.log("PWA is ready for offline use");
  },
  onRegistered(registration) {
    console.log("Service Worker registered:", registration);
  },
  onRegisterError(error) {
    console.log("Service Worker registration failed:", error);
  },
});

document.addEventListener("DOMContentLoaded", async () => {
  const app = new App({
    content: document.querySelector("#main-content"),
    drawerButton: document.querySelector("#drawer-button"),
    navigationDrawer: document.querySelector("#navigation-drawer"),
    logoutButton: document.querySelector("#logout-btn"),
    newStoryButton: document.querySelector("#add-story-btn"),
  });
  await app.renderPage();

  window.addEventListener("hashchange", async () => {
    await app.renderPage();
  });
});
