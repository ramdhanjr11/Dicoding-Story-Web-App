import { precacheAndRoute, cleanupOutdatedCaches } from "workbox-precaching";
import { registerRoute } from "workbox-routing";
import {
  CacheFirst,
  StaleWhileRevalidate,
  NetworkFirst,
} from "workbox-strategies";
import { ExpirationPlugin } from "workbox-expiration";
import { CacheableResponsePlugin } from "workbox-cacheable-response";
import { clientsClaim } from "workbox-core";

precacheAndRoute(self.__WB_MANIFEST);

skipWaiting();
clientsClaim();
cleanupOutdatedCaches();

registerRoute(
  /^https:\/\/story-api\.dicoding\.dev\/images\/.*/,
  new NetworkFirst({
    cacheName: "dicoding-images-cache",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 200,
        maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
      }),
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
    ],
  }),
);

registerRoute(
  /^https:\/\/story-api\.dicoding\.dev\/.*/,
  new StaleWhileRevalidate({
    cacheName: "dicoding-api-cache",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 60 * 60 * 24 * 7, // 7 days
      }),
      new CacheableResponsePlugin({
        statuses: [0, 200, 201],
      }),
      {
        async handlerDidError() {
          return new Response(
            JSON.stringify({
              error: "Network request failed",
              message:
                "Unable to fetch from API. Please check your connection.",
            }),
            {
              status: 503,
              headers: { "Content-Type": "application/json" },
            },
          );
        },
      },
    ],
  }),
);

registerRoute(
  /^https:\/\/cdnjs\.cloudflare\.com\/.*/,
  new CacheFirst({
    cacheName: "cdn-cache",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 60,
        maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
      }),
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
    ],
  }),
);

registerRoute(
  /^https:\/\/unpkg\.com\/.*/,
  new CacheFirst({
    cacheName: "unpkg-cache",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 60,
        maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
      }),
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
    ],
  }),
);

registerRoute(
  /^https:\/\/.*\.(css)$/,
  new CacheFirst({
    cacheName: "styles-cache",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
      }),
      new CacheableResponsePlugin({
        statuses: [0, 200],
      }),
    ],
  }),
);

registerRoute(
  /^https:\/\/.*\.(png|jpg|jpeg|svg|gif|webp)$/,
  new CacheFirst({
    cacheName: "images-cache",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 60 * 60 * 24 * 30, // 30 days
      }),
    ],
  }),
);

registerRoute(
  /^https:\/\/.*\/api\/.*/,
  new NetworkFirst({
    cacheName: "api-cache",
    plugins: [
      new ExpirationPlugin({
        maxEntries: 50,
        maxAgeSeconds: 60 * 5, // 5 minutes
      }),
      new CacheableResponsePlugin({
        statuses: [0, 200, 201],
      }),
    ],
  }),
);

self.addEventListener("push", (event) => {
  console.log("📤 Push message received:", event.data.text());

  if (!(self.Notification && self.Notification.permission === "granted")) {
    return;
  }

  try {
    const data = event.data?.json() ?? {};

    const title = "New story available";
    const body = data.options.body;
    const icon = "src/public/icons/icon-192x192.png";

    event.waitUntil(
      self.registration.showNotification(title, {
        body,
        icon,
      }),
    );
  } catch (error) {
    console.error("❌ Error showing notification:", error);
  }
});
