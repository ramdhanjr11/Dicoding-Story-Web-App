import CONFIG from "../config";

export function showFormattedDate(date, locale = "en-US", options = {}) {
  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...options,
  });
}

export function sleep(time = 1000) {
  return new Promise((resolve) => setTimeout(resolve, time));
}

export function convertBase64ToUint8Array(base64String) {
  const base64 = base64String
    .padEnd(base64String.length + ((4 - (base64String.length % 4)) % 4), "=")
    .replace(/-/g, "+")
    .replace(/_/g, "/");
  const rawData = atob(base64);

  return new Uint8Array(rawData.split("").map((char) => char.charCodeAt(0)));
}

export async function requestNotificationPermission() {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
    console.log("Push notifications tidak didukung");
    return false;
  }

  const result = await Notification.requestPermission();

  if (result === "denied") {
    console.log("Izin notification ditolak.");
    return false;
  }

  if (result === "default") {
    console.log("Izin notification ditutup atau diabaikan.");
    return false;
  }

  console.log("Izin notification diterima");
  return true;
}

export async function subscribeToPushManager() {
  const registration = await navigator.serviceWorker.ready;
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: convertBase64ToUint8Array(CONFIG.VAPID),
  });

  console.log("Subscribed to push:", subscription);

  return subscription;
}

export async function unsubscribeFromPushManager() {
  const registration = await getPushSubscription();
  await registration?.unsubscribe();

  console.log("Unsubscribed success from push manager");
}

export function sendMessageToSW(message) {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.controller?.postMessage(message);
  }
}

export async function getPushSubscription() {
  const registration = await navigator.serviceWorker.getRegistration();
  return await registration.pushManager.getSubscription();
}

export async function isCurrentPushSubscriptionAvailable() {
  return !!(await getPushSubscription());
}
