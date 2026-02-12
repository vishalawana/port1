import type { Metadata } from "next";
import Link from "next/link";
import { compileMDX } from "next-mdx-remote/rsc";
import { getAllSlugs, getPostBySlug } from "@/lib/mdx";

interface BlogPostPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const slugs = getAllSlugs();
    return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
    params,
}: BlogPostPageProps): Promise<Metadata> {
    const { slug } = await params;
    const { meta } = getPostBySlug(slug);
    return {
        title: meta.title,
        description: meta.description,
        openGraph: {
            title: meta.title,
            description: meta.description,
            type: "article",
            publishedTime: meta.date,
        },
    };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const { meta, content } = getPostBySlug(slug);

    const { content: mdxContent } = await compileMDX({
        source: content,
        options: { parseFrontmatter: false },
    });

    const formattedDate = new Date(meta.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    // Estimate reading time
    const wordCount = content.split(/\s+/).length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));

    return (
        <article>
            {/* Back link */}
            <Link
                href="/blog"
                className="mb-8 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
            >
                <span aria-hidden="true">←</span>
                Back to blog
            </Link>

            {/* Header */}
            <header className="mb-10 space-y-4">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    {meta.title}
                </h1>
                <div className="flex items-center gap-3 font-mono text-xs text-muted">
                    <time dateTime={meta.date}>{formattedDate}</time>
                    <span className="text-border-light">·</span>
                    <span>{readingTime} min read</span>
                </div>
            </header>

            {/* Content */}
            <div className="prose prose-lg max-w-none">{mdxContent}</div>

            {/* Footer */}
            <div className="mt-16 border-t border-border pt-8">
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
                >
                    <span aria-hidden="true">←</span>
                    All posts
                </Link>
            </div>
        </article>
    );
}
