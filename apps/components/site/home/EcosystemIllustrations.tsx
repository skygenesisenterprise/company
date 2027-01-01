import type { ProductCategory } from "@/lib/content/products/types";

function Frame({ children }: { children: React.ReactNode }) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 400 170"
			className="h-32 w-full text-muted-foreground/70 sm:h-36"
			fill="none"
			stroke="currentColor"
			strokeWidth="1"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			{children}
		</svg>
	);
}

function CloudInfrastructure() {
	return (
		<Frame>
			<path d="M52 140h296M92 36v104M308 36v104" strokeOpacity="0.25" strokeDasharray="3 5" />
			<rect x="104" y="40" width="72" height="24" rx="3" />
			<rect x="104" y="70" width="72" height="24" rx="3" />
			<rect x="104" y="100" width="72" height="24" rx="3" />
			<rect x="224" y="40" width="72" height="24" rx="3" />
			<rect x="224" y="70" width="72" height="24" rx="3" />
			<rect x="224" y="100" width="72" height="24" rx="3" />
			<circle cx="116" cy="52" r="2" fill="#818cf8" stroke="none" />
			<circle cx="116" cy="82" r="2" fill="#818cf8" stroke="none" />
			<circle cx="116" cy="112" r="2" fill="#818cf8" stroke="none" />
			<circle cx="236" cy="52" r="2" fill="#818cf8" stroke="none" />
			<circle cx="236" cy="82" r="2" fill="#818cf8" stroke="none" />
			<circle cx="236" cy="112" r="2" fill="#818cf8" stroke="none" />
			<path d="M176 52h48M176 82h48M176 112h48" strokeOpacity="0.5" strokeDasharray="4 4" />
			<path d="M200 24v-10M200 136v14" strokeOpacity="0.4" />
			<rect x="188" y="8" width="24" height="12" rx="2" />
			<rect x="188" y="148" width="24" height="12" rx="2" />
			<path d="M140 52h0M260 82h0" />
		</Frame>
	);
}

function SoftwareDevelopment() {
	return (
		<Frame>
			<rect x="56" y="34" width="288" height="104" rx="6" />
			<path d="M56 52h288" strokeOpacity="0.6" />
			<circle cx="70" cy="43" r="2" fill="currentColor" stroke="none" />
			<circle cx="78" cy="43" r="2" fill="currentColor" stroke="none" />
			<circle cx="86" cy="43" r="2" fill="currentColor" stroke="none" />
			<rect x="72" y="68" width="72" height="52" rx="3" />
			<path d="M84 84h38M84 94h28M84 104h44" strokeOpacity="0.5" />
			<rect x="160" y="68" width="76" height="24" rx="3" />
			<path d="M174 80h26" strokeOpacity="0.5" />
			<path d="M156 116l12-10-12-10M192 116l12-10-12-10" />
			<path d="M252 76h68M252 90h54M252 104h64M252 118h40" strokeOpacity="0.5" />
			<circle cx="310" cy="120" r="3" fill="#818cf8" stroke="none" />
			<path d="M310 120L340 96" strokeOpacity="0.5" />
			<circle cx="342" cy="94" r="3" />
		</Frame>
	);
}

function BusinessServices() {
	return (
		<Frame>
			<path d="M42 132h316" strokeOpacity="0.4" />
			<rect x="68" y="48" width="82" height="64" rx="4" />
			<rect x="159" y="34" width="82" height="78" rx="4" />
			<rect x="250" y="56" width="82" height="56" rx="4" />
			<path d="M82 64h38M82 76h50M82 88h30M82 100h42" strokeOpacity="0.5" />
			<path d="M174 52h42M174 66h52M174 80h36M174 94h46" strokeOpacity="0.5" />
			<path d="M264 72h38M264 86h50M264 100h30" strokeOpacity="0.5" />
			<path d="M108 48V30h120v18M200 112v16h90v-16" strokeOpacity="0.5" strokeDasharray="4 4" />
			<circle cx="108" cy="28" r="3" fill="#818cf8" stroke="none" />
			<circle cx="200" cy="130" r="3" fill="#818cf8" stroke="none" />
			<circle cx="290" cy="126" r="3" />
		</Frame>
	);
}

function MediaEntertainment() {
	return (
		<Frame>
			<rect x="58" y="40" width="140" height="88" rx="6" />
			<path d="M120 70l28 14-28 14V70Z" />
			<rect x="218" y="40" width="124" height="38" rx="4" />
			<rect x="218" y="90" width="124" height="38" rx="4" />
			<path d="M232 54h44M232 66h76M232 104h52M232 116h68" strokeOpacity="0.5" />
			<path d="M58 148h284" strokeOpacity="0.3" />
			<path
				d="M70 142c12-10 18-10 30 0s18 10 30 0 18-10 30 0 18 10 30 0 18-10 30 0 18 10 30 0 18-10 30 0 18 10 30 0"
				strokeOpacity="0.45"
			/>
			<circle cx="356" cy="58" r="4" fill="#818cf8" stroke="none" />
			<circle cx="356" cy="109" r="4" />
		</Frame>
	);
}

export function EcosystemIllustration({ category }: { category: ProductCategory }) {
	switch (category) {
		case "cloud-infrastructure":
			return <CloudInfrastructure />;
		case "software-development":
			return <SoftwareDevelopment />;
		case "business-services":
			return <BusinessServices />;
		case "media-entertainment":
			return <MediaEntertainment />;
	}
}
