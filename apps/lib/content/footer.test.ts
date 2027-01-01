import { describe, expect, it } from "vitest";
import {
	collectFooterLinks,
	filterFooterLinks,
	footerBrand,
	footerColumns,
	footerLegal,
	footerSocials,
	footerStatus,
	formatFooterRelease,
	getStatusMeta,
	getVisibleFooterColumns,
	getVisibleFooterGroups,
	parseReleaseVersion,
} from "./footer";
import { resolveThemePreference } from "../theme";
import { AVAILABLE_INTERNAL_PATHS } from "@/lib/navigation/resolve";

describe("footer configuration", () => {
	it("builds four corporate navigation columns", () => {
		const columns = getVisibleFooterColumns();
		expect(columns).toHaveLength(4);
		for (const column of columns) {
			expect(column.groups).toHaveLength(1);
			for (const group of column.groups) {
				expect(group.title.length).toBeGreaterThan(0);
				expect(group.links.length).toBeGreaterThan(0);
			}
		}
		expect(getVisibleFooterGroups().map((group) => group.title)).toEqual([
			"Products",
			"Developers",
			"Resources",
			"Company",
		]);
		expect(footerBrand.name).toBe("Sky Genesis Enterprise");
		expect(footerBrand.description).toContain("open technologies");
	});

	it("uses valid, non-placeholder destinations everywhere", () => {
		const all = collectFooterLinks();
		expect(all.length).toBeGreaterThan(20);
		for (const entry of all) {
			expect(entry.label.trim().length).toBeGreaterThan(0);
			expect(entry.href).not.toBe("#");
			expect(entry.href).not.toContain("TODO");
			expect(entry.href).not.toContain("example.com");
			expect(entry.href).not.toContain("company.com");
			if (/^https:\/\//.test(entry.href)) continue;
			expect(entry.href.startsWith("/")).toBe(true);
			expect(AVAILABLE_INTERNAL_PATHS.has(entry.href)).toBe(true);
		}
	});

	it("filters disabled links and empty groups before rendering", () => {
		const custom = getVisibleFooterColumns([
			{
				groups: [
					{ title: "Empty", links: [] },
					{ title: "Disabled", links: [{ label: "Off", href: "/products", enabled: false }] },
					{ title: "Kept", links: [{ label: "Products", href: "/products" }] },
				],
			},
		]);
		expect(custom).toHaveLength(1);
		expect(custom[0].groups.map((group) => group.title)).toEqual(["Kept"]);
		expect(filterFooterLinks([{ label: "Hash", href: "#" }])).toHaveLength(0);
	});

	it("keeps verified social links and dynamic copyright holder", () => {
		expect(footerSocials.map((social) => social.name)).toEqual(["GitHub", "Discord"]);
		expect(footerSocials.every((social) => social.href?.startsWith("https://"))).toBe(true);
		expect(footerSocials.find((social) => social.name === "GitHub")?.href).toBe(
			"https://github.com/skygenesisenterprise",
		);
		expect(footerLegal.copyrightHolder).toBe("Sky Genesis Enterprise");
	});

	it("does not expose release data in the branding column", () => {
		expect(footerColumns.flatMap((column) => column.groups).flatMap((group) => group.links).some((link) => link.label.toLowerCase().includes("release"))).toBe(false);
	});
});

describe("footer status and release helpers", () => {
	it("returns a neutral label when status is unavailable or stale", () => {
		expect(getStatusMeta(null)).toEqual({ label: "System Status", tone: "neutral" });
		expect(getStatusMeta("something-else")).toEqual({ label: "System Status", tone: "neutral" });
		expect(footerStatus.pageUrl).toBe("https://status.skygenesisenterprise.com");
	});

	it("maps every public status to the correct tone", () => {
		expect(getStatusMeta("operational").tone).toBe("operational");
		expect(getStatusMeta("degraded_performance").tone).toBe("warning");
		expect(getStatusMeta("under_maintenance").tone).toBe("warning");
		expect(getStatusMeta("partial_outage").tone).toBe("critical");
		expect(getStatusMeta("major_outage").tone).toBe("critical");
	});

	it("validates release metadata and falls back cleanly", () => {
		expect(parseReleaseVersion("1.4.10")).toBe("1.4.10");
		expect(parseReleaseVersion("v2.0.0-beta.1")).toBe("2.0.0-beta.1");
		expect(parseReleaseVersion("next")).toBeNull();
		expect(parseReleaseVersion(undefined)).toBeNull();
		expect(formatFooterRelease("1.4.10")).toBe("v1.4.10 ↗");
		expect(formatFooterRelease(null)).toBe("Latest release ↗");
	});
});

describe("theme preferences", () => {
	it("resolves light, dark and system preferences", () => {
		expect(resolveThemePreference("light", true)).toBe("light");
		expect(resolveThemePreference("dark", false)).toBe("dark");
		expect(resolveThemePreference("system", true)).toBe("dark");
		expect(resolveThemePreference("system", false)).toBe("light");
	});
});
