import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "ferdousbhai-com",
		compatibilityDate: "2026-12-01",
		// Only the project clips run the script, which answers the byte-range
		// requests Safari needs to play video; the assets serve everything else.
		entrypoint: "./src/worker.js",
		assets: {
			notFoundHandling: "404-page",
			runWorkerFirst: ["/img/work/*.mp4"],
		},
		env: { ASSETS: bindings.assets() },
		observability: { enabled: true, traces: { enabled: false } },
		previewUrls: false,
		domains: ["ferdousbhai.com", "www.ferdousbhai.com"],
		workersDev: false,
	},
});
