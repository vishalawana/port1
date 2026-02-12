import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/mdx";

export const metadata: Metadata = {
    title: "Blog",
    description:
        "Thoughts on backend architecture, database optimization, and building scalable systems.",
};

export default function BlogPage() {
    const posts = getAllPosts();

    return (
        <div className="space-y-12">
            {/* Header */}
            <div className="space-y-4">
                <h1 className="text-3xl font-bold tracking-tight">Blog</h1>
                <p className="text-muted">
                    Writing about backend engineering, system design, and lessons learned
                    in production.
                </p>
            </div>

            {/* Posts */}
            <div className="space-y-2">
                {posts.map((post) => (
                    <Link
                        key={post.slug}
                        href={`/blog/${post.slug}`}
                        className="group -mx-3 flex items-baseline justify-between gap-4 rounded-lg px-3 py-4 transition-colors hover:bg-surface-light"
                    >
                        <div className="min-w-0 space-y-1">
                            <h2 className="font-medium text-foreground transition-colors group-hover:text-accent">
                                {post.title}
                            </h2>
                            <p className="truncate text-sm text-muted">{post.description}</p>
                        </div>
                        <time className="shrink-0 font-mono text-xs text-muted">
                            {new Date(post.date).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                            })}
                        </time>
                    </Link>
                ))}
            </div>

            {posts.length === 0 && (
                <p className="py-12 text-center text-muted">No posts yet.</p>
            )}
        </div>
    );
}
