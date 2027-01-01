import { Link } from "@company/react";
import { SiteFrame } from "@/components/site/SiteFrame";
import { getHomepageNews } from "@/lib/content/updates";
import { Eyebrow } from "./landing/primitives";

export function NewsSection() {
	const articles = getHomepageNews();
	if (articles.length === 0) return null;

	return (
		<section
			id="news"
			aria-labelledby="news-title"
			className="relative border-t border-border py-20 sm:py-24"
		>
			<SiteFrame className="flex flex-col gap-10">
				<Eyebrow label="News" accent="#818cf8" />
				<h2
					id="news-title"
					className="text-balance font-sans text-4xl font-medium leading-[1.05] tracking-[-0.04em] text-foreground sm:text-5xl"
				>
					Latest from Sky Genesis Enterprise.
				</h2>
				<ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
					{articles.map((article) => (
						<li key={article.id} className="bg-background">
							<Link
								href={article.href}
								variant="plain"
								className="group flex h-full flex-col gap-3 p-6 no-underline! transition-colors hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
							>
								<p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
									{article.category} · <time dateTime={article.publishedAt}>{article.publishedAt}</time>
								</p>
								<h3 className="text-lg font-semibold tracking-[-0.01em] text-foreground group-hover:text-primary">
									{article.title}
								</h3>
								<p className="text-sm leading-relaxed text-muted-foreground">{article.description}</p>
							</Link>
						</li>
					))}
				</ul>
			</SiteFrame>
		</section>
	);
}
