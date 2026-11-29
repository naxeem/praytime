const version = "1.1-qi-01";
const cacheName = `praytime-${version}`;
const precacheAssets = [
	"./",
	"./index.html",
	"./js/adhan.umd.min.js",
	"./js/dayjs.min.js",
	"./js/duration.js",
	"./style.css",
];

self.addEventListener("install", (e) => {
	e.waitUntil(
		caches.open(cacheName).then((cache) => {
			return cache.addAll(precacheAssets).then(() => self.skipWaiting());
		})
	);
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		caches
			.keys()
			.then((keys) =>
				Promise.all(
					keys
						.filter((key) => key.startsWith("praytime-") && key !== cacheName)
						.map((key) => caches.delete(key))
				)
			)
			.then(() => self.clients.claim())
	);
});

self.addEventListener("fetch", (event) => {
	const { request } = event;
	if (request.method !== "GET") return;

	const url = new URL(request.url);
	// Never cache external geocoding API calls
	if (url.origin !== self.location.origin) return;

	const isDocumentOrStyle =
		request.mode === "navigate" ||
		url.pathname.endsWith(".html") ||
		url.pathname.endsWith(".css");

	if (isDocumentOrStyle) {
		// Network-first for HTML/CSS so updates arrive promptly, with offline cache fallback
		event.respondWith(
			fetch(request)
				.then((response) => {
					const clone = response.clone();
					caches.open(cacheName).then((cache) => cache.put(request, clone));
					return response;
				})
				.catch(() =>
					caches
						.open(cacheName)
						.then((cache) => cache.match(request, { ignoreSearch: true }))
				)
		);
		return;
	}

	// Cache-first for static libraries and icons
	event.respondWith(
		caches
			.open(cacheName)
			.then((cache) => cache.match(request, { ignoreSearch: true }))
			.then((response) => response || fetch(request))
	);
});
