import { describe, expect, it } from "vitest";
import {
	collectNavigationLinks,
	getActiveMenuId,
	getMegaMenus,
	getMenuDestinations,
	headerActions,
	isExternalHref,
	mainNavigation,
	mobileUtilityActions,
} from "./navigation";
import { AVAILABLE_INTERNAL_PATHS, isAvailableInternalPath } from "@/lib/navigation/resolve";
import {
	initialMegaMenuState,
	megaMenuReducer,
} from "../../components/site/navigation/menu-state";

describe("navigation configuration", () => {
	it("exposes the five corporate top-level entries in order", () => {
		expect(mainNavigation.map((entry) => entry.label)).toEqual([
			"Products",
			"Solutions",
			"Developers",
			"Resources",
			"Company",
		]);
		expect(mainNavigation.every((entry) => entry.kind === "menu")).toBe(true);
	});

	it("gives each corporate group a mega menu with four content areas", () => {
		const menus = getMegaMenus();
		expect(menus.map((menu) => menu.id)).toEqual([
			"products",
			"solutions",
			"developers",
			"resources",
			"company",
		]);
		for (const menu of menus) {
			expect(menu.columns).toHaveLength(4);
			for (const column of menu.columns) {
				expect(column.heading.length).toBeGreaterThan(0);
				expect(column.items.length).toBeGreaterThan(0);
			}
		}
		const products = getMegaMenus().find((menu) => menu.id === "products");
		for (const column of products?.columns ?? []) {
			expect(column.items).toHaveLength(4);
		}
		expect(products?.footer?.map((item) => item.title)).toEqual([
			"Open source",
			"Product updates",
		]);
		expect(products?.primary.label).toBe("View all products");
	});

	it("uses valid, non-placeholder destinations everywhere", () => {
		const all = collectNavigationLinks();
		expect(all.length).toBeGreaterThan(50);
		for (const entry of all) {
			expect(entry.label.trim().length).toBeGreaterThan(0);
			expect(entry.href.trim().length).toBeGreaterThan(0);
			expect(entry.href).not.toBe("#");
			expect(entry.href).not.toContain("example.com");
			expect(entry.href).not.toContain("company.com");
			const external = entry.external ?? isExternalHref(entry.href);
			if (external) {
				expect(entry.href).toMatch(/^(https:\/\/|mailto:)/);
			} else {
				expect(entry.href.startsWith("/")).toBe(true);
				expect(isAvailableInternalPath(entry.href), entry.href).toBe(true);
			}
		}
		for (const menu of getMegaMenus()) {
			for (const destination of [
				...menu.columns.flatMap((column) => column.items),
				...(menu.footer ?? []).map((item) => ({ label: item.title, href: item.href, external: item.external })),
				menu.primary,
			]) {
				if (isExternalHref(destination.href)) continue;
				expect(AVAILABLE_INTERNAL_PATHS.has(destination.href.split("#")[0])).toBe(true);
			}
		}
	});

	it("shares the same destinations between desktop menus and mobile", () => {
		for (const menu of getMegaMenus()) {
			const destinations = getMenuDestinations(menu);
			for (const column of menu.columns) {
				for (const item of column.items) {
					expect(destinations).toContainEqual(item);
				}
			}
			if (menu.footer) {
				for (const featured of menu.footer) {
					expect(destinations.some((item) => item.href === featured.href)).toBe(true);
				}
			}
		}
		expect(mobileUtilityActions.map((item) => item.label)).toEqual([
			"GitHub",
			"Open Source",
			"Contact",
		]);
	});

	it("keeps only verified external hosts", () => {
		const allowedExternalHosts = ["github.com", "discord.gg"];
		for (const entry of collectNavigationLinks()) {
			if (isExternalHref(entry.href)) {
				expect(allowedExternalHosts).toContain(new URL(entry.href).hostname);
			}
		}
	});

	it("maps route prefixes and explicit metadata to active menus", () => {
		expect(getActiveMenuId("/products/notploy")).toBe("products");
		expect(getActiveMenuId("/solutions/enterprise")).toBe("solutions");
		expect(getActiveMenuId("/developers/documentation")).toBe("developers");
		expect(getActiveMenuId("/resources/blog")).toBe("resources");
		expect(getActiveMenuId("/company/about")).toBe("company");
		expect(getActiveMenuId("/open-source")).toBe("developers");
	});

	it("keeps the corporate right header actions", () => {
		expect(headerActions.github.label).toBe("GitHub");
		expect(headerActions.github.href).toBe("https://github.com/skygenesisenterprise");
		expect(headerActions.contactSales.label).toBe("Contact sales");
		expect(headerActions.contactSales.href).toBe("/contact-sales");
	});
});

describe("mega menu state", () => {
	it("opens one menu and switches cleanly to another", () => {
		const opened = megaMenuReducer(initialMegaMenuState, { type: "open", id: "products" });
		expect(opened.openId).toBe("products");
		const switched = megaMenuReducer(opened, { type: "open", id: "developers" });
		expect(switched.openId).toBe("developers");
	});

	it("closes when the active trigger is toggled", () => {
		const opened = megaMenuReducer(initialMegaMenuState, { type: "toggle", id: "solutions" });
		expect(opened.openId).toBe("solutions");
		const closed = megaMenuReducer(opened, { type: "toggle", id: "solutions" });
		expect(closed.openId).toBeNull();
	});

	it("closes on escape, outside click, navigation and explicit close", () => {
		const opened = megaMenuReducer(initialMegaMenuState, { type: "open", id: "resources" });
		for (const type of ["escape", "outside", "navigate", "close"] as const) {
			expect(megaMenuReducer(opened, { type }).openId).toBeNull();
		}
	});
});
