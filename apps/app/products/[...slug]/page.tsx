import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage } from "@/components/site/products/ProductPage";
import { getProductByPath, productDefinitions } from "@/lib/content/products";
import { pageMetadata } from "@/lib/domain/queries";

type PageProps = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
	return productDefinitions
		.filter((product) => product.published)
		.map((product) => ({
			slug: product.canonicalPath.replace("/products/", "").split("/"),
		}));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
	const { slug } = await params;
	const path = `/products/${slug.join("/")}`;
	const product = getProductByPath(path);
	if (!product?.published) {
		return { title: "Product not found", robots: { index: false } };
	}
	return pageMetadata({
		title: product.seo.title,
		description: product.seo.description,
		path: product.canonicalPath,
	});
}

export default async function ProductRoutePage({ params }: PageProps) {
	const { slug } = await params;
	const path = `/products/${slug.join("/")}`;
	const product = getProductByPath(path);
	if (!product?.published) notFound();
	return <ProductPage product={product} />;
}
