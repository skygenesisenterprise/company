/**
 * Build the local dotted Europe illustration from Natural Earth 1:50m
 * country boundaries (public domain).
 *
 * Source: https://github.com/nvkelso/natural-earth-vector
 * Output: apps/public/illustrations/europe.svg
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE =
	"https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson";
const COUNTRIES = new Set([
	"BEL", "FRA", "DEU", "NLD", "LUX", "IRL", "GBR", "ESP", "PRT", "ITA",
	"CHE", "AUT", "CZE", "POL", "SVK", "HUN", "SVN", "HRV", "BIH", "SRB",
	"MNE", "ALB", "MKD", "GRC", "BGR", "ROU", "MDA", "UKR", "LTU", "LVA",
	"EST", "FIN", "SWE", "NOR", "DNK", "ISL", "CYP", "MLT", "TUR",
]);
const BBOX = { minLon: -12, maxLon: 44, minLat: 34.5, maxLat: 71.5 };
const WIDTH = 720;
const HEIGHT = 800;
const COS_LAT = Math.cos((53 * Math.PI) / 180);

function project([lon, lat]) {
	const x = ((lon - BBOX.minLon) * COS_LAT) / ((BBOX.maxLon - BBOX.minLon) * COS_LAT);
	const y = (BBOX.maxLat - lat) / (BBOX.maxLat - BBOX.minLat);
	return [Math.round(x * WIDTH * 10) / 10, Math.round(y * HEIGHT * 10) / 10];
}

function clipRing(ring) {
	let output = ring;
	const clip = (inside, intersect) => {
		const input = output;
		output = [];
		if (input.length === 0) return;
		let previous = input[input.length - 1];
		let previousInside = inside(previous);
		for (const point of input) {
			const pointInside = inside(point);
			if (pointInside) {
				if (!previousInside) output.push(intersect(previous, point));
				output.push(point);
			} else if (previousInside) {
				output.push(intersect(previous, point));
			}
			previous = point;
			previousInside = pointInside;
		}
	};
	clip(
		([lon]) => lon >= BBOX.minLon,
		([lonA, latA], [lonB, latB]) => {
			const t = (BBOX.minLon - lonA) / (lonB - lonA);
			return [BBOX.minLon, latA + t * (latB - latA)];
		},
	);
	clip(
		([lon]) => lon <= BBOX.maxLon,
		([lonA, latA], [lonB, latB]) => {
			const t = (BBOX.maxLon - lonA) / (lonB - lonA);
			return [BBOX.maxLon, latA + t * (latB - latA)];
		},
	);
	clip(
		([, lat]) => lat >= BBOX.minLat,
		([lonA, latA], [lonB, latB]) => {
			const t = (BBOX.minLat - latA) / (latB - latA);
			return [lonA + t * (lonB - lonA), BBOX.minLat];
		},
	);
	clip(
		([, lat]) => lat <= BBOX.maxLat,
		([lonA, latA], [lonB, latB]) => {
			const t = (BBOX.maxLat - latA) / (latB - latA);
			return [lonA + t * (lonB - lonA), BBOX.maxLat];
		},
	);
	return output;
}

function simplify(points, tolerance) {
	if (points.length <= 4) return points;
	const sqTolerance = tolerance * tolerance;
	const sqSegmentDistance = (p, a, b) => {
		let x = a[0];
		let y = a[1];
		let dx = b[0] - x;
		let dy = b[1] - y;
		if (dx !== 0 || dy !== 0) {
			const t = ((p[0] - x) * dx + (p[1] - y) * dy) / (dx * dx + dy * dy);
			if (t > 1) {
				x = b[0];
				y = b[1];
			} else if (t > 0) {
				x += dx * t;
				y += dy * t;
			}
		}
		dx = p[0] - x;
		dy = p[1] - y;
		return dx * dx + dy * dy;
	};
	const simplifyStep = (first, last, output) => {
		let maxSq = sqTolerance;
		let index = -1;
		for (let i = first + 1; i < last; i++) {
			const sq = sqSegmentDistance(points[i], points[first], points[last]);
			if (sq > maxSq) {
				index = i;
				maxSq = sq;
			}
		}
		if (index !== -1) {
			if (index - first > 1) simplifyStep(first, index, output);
			output.push(points[index]);
			if (last - index > 1) simplifyStep(index, last, output);
		}
	};
	const output = [points[0]];
	simplifyStep(0, points.length - 1, output);
	output.push(points[points.length - 1]);
	return output;
}

function ringToPath(ring) {
	const projected = ring.map(project);
	const simplified = simplify(projected, 0.75);
	if (simplified.length < 3) return "";
	return (
		simplified
			.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x} ${y}`)
			.join(" ") + " Z"
	);
}

function polygonsFor(country) {
	const geometry = country.geometry;
	if (!geometry) return [];
	if (geometry.type === "Polygon") return [geometry.coordinates];
	if (geometry.type === "MultiPolygon") return geometry.coordinates;
	return [];
}

const response = await fetch(SOURCE);
if (!response.ok) throw new Error(`Natural Earth download failed: ${response.status}`);
const collection = await response.json();
const countries = collection.features
	.filter((feature) => COUNTRIES.has(feature.properties?.ADM0_A3))
	.sort((a, b) => a.properties.ADM0_A3.localeCompare(b.properties.ADM0_A3));

const parts = [];
const belgiumParts = [];
for (const feature of countries) {
	const isBelgium = feature.properties.ADM0_A3 === "BEL";
	const paths = [];
	for (const polygon of polygonsFor(feature)) {
		for (const ring of polygon) {
			const clipped = clipRing(ring);
			const path = ringToPath(clipped);
			if (path) paths.push(path);
		}
	}
	const d = paths.join(" ");
	if (!d) continue;
	if (isBelgium) belgiumParts.push(d);
	else parts.push(`<path d="${d}" />`);
}

const [liegeX, liegeY] = project([5.5797, 50.6326]);
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-labelledby="title desc">
  <title id="title">Dotted map of Europe highlighting Belgium and Liège</title>
  <desc id="desc">Monochrome dotted map of European countries. Belgium is highlighted in indigo and Liège is marked. Boundaries from Natural Earth, public domain.</desc>
  <defs>
    <pattern id="dots" width="7" height="7" patternUnits="userSpaceOnUse">
      <circle cx="1.8" cy="1.8" r="1.15" fill="currentColor" />
    </pattern>
    <pattern id="dots-accent" width="5" height="5" patternUnits="userSpaceOnUse">
      <circle cx="1.4" cy="1.4" r="1.2" fill="#818cf8" />
    </pattern>
    <clipPath id="land">
      ${parts.join("\n      ")}
      ${belgiumParts.map((d) => `<path d="${d}" />`).join("\n      ")}
    </clipPath>
    <radialGradient id="glow" cx="35%" cy="55%" r="55%">
      <stop offset="0%" stop-color="#818cf8" stop-opacity="0.16" />
      <stop offset="60%" stop-color="#818cf8" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#818cf8" stop-opacity="0" />
    </radialGradient>
  </defs>
  <g fill="none" stroke="currentColor" stroke-width="0.55" opacity="0.16">
    ${Array.from({ length: 10 }, (_, i) => `<path d="M0 ${(i + 1) * 80}" />`).join("\n    ")}
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${(i + 1) * 80} 0V${HEIGHT}" />`).join("\n    ")}
  </g>
  <circle cx="280" cy="400" r="340" fill="url(#glow)" />
  <g class="map-land" fill="url(#dots)" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.32">
    ${parts.join("\n    ")}
  </g>
  <g class="map-accent" fill="url(#dots-accent)" stroke="#818cf8" stroke-width="1" stroke-opacity="0.8">
    ${belgiumParts.map((d) => `<path d="${d}" />`).join("\n    ")}
  </g>
  <g aria-hidden="true">
    <circle cx="${liegeX}" cy="${liegeY}" r="7" fill="#818cf8" fill-opacity="0.16" class="lp-pulse" />
    <circle cx="${liegeX}" cy="${liegeY}" r="2.4" fill="#c7d2fe" />
    <line x1="${liegeX + 3}" y1="${liegeY - 3}" x2="${liegeX + 28}" y2="${liegeY - 24}" stroke="#818cf8" stroke-width="0.8" />
    <text x="${liegeX + 33}" y="${liegeY - 26}" fill="#c7d2fe" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" letter-spacing="0.08em">LIÈGE</text>
  </g>
</svg>
`;

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const target = resolve(root, "public/illustrations/europe.svg");
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, svg);
console.log(`Wrote ${target} (${svg.length} bytes, ${countries.length} countries)`);
