import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDirectory = path.join(process.cwd(), "content");

export interface PostMeta {
    title: string;
    date: string;
    description: string;
    slug: string;
}

export function getAllPosts(): PostMeta[] {
    const files = fs.readdirSync(contentDirectory);

    const posts = files
        .filter((file) => file.endsWith(".mdx"))
        .map((file) => {
            const slug = file.replace(/\.mdx$/, "");
            const filePath = path.join(contentDirectory, file);
            const fileContent = fs.readFileSync(filePath, "utf-8");
            const { data } = matter(fileContent);

            return {
                title: data.title,
                date: data.date,
                description: data.description,
                slug,
            };
        })
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return posts;
}

export function getPostBySlug(slug: string) {
    const filePath = path.join(contentDirectory, `${slug}.mdx`);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(fileContent);

    return {
        meta: {
            title: data.title,
            date: data.date,
            description: data.description,
            slug,
        },
        content,
    };
}

export function getAllSlugs(): string[] {
    const files = fs.readdirSync(contentDirectory);
    return files
        .filter((file) => file.endsWith(".mdx"))
        .map((file) => file.replace(/\.mdx$/, ""));
}
