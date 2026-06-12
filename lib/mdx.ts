import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
export { formatDate } from "./utils";

const contentDir = path.join(process.cwd(), "content");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
  readingTime: string;
  github?: string;
  demo?: string;
}

export interface Post extends PostMeta {
  content: string;
}

export function getAllPosts(dir: "blog" | "projects"): PostMeta[] {
  const dirPath = path.join(contentDir, dir);
  if (!fs.existsSync(dirPath)) return [];

  return fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith(".mdx"))
    .map((filename) => {
      const slug = filename.replace(".mdx", "");
      const source = fs.readFileSync(path.join(dirPath, filename), "utf8");
      const { data } = matter(source);
      const rt = readingTime(source);
      return {
        slug,
        title: data.title as string,
        date: data.date as string,
        description: data.description as string,
        tags: (data.tags as string[]) ?? [],
        readingTime: rt.text,
        github: data.github as string | undefined,
        demo: data.demo as string | undefined,
      };
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllTags(dir: "blog" | "projects"): string[] {
  const posts = getAllPosts(dir);
  const tagSet = new Set<string>();
  posts.forEach((p) => p.tags.forEach((t) => tagSet.add(t)));
  return Array.from(tagSet).sort();
}

export function getPost(dir: "blog" | "projects", slug: string): Post | null {
  const filePath = path.join(contentDir, dir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);
  const rt = readingTime(source);
  return {
    slug,
    title: data.title as string,
    date: data.date as string,
    description: data.description as string,
    tags: (data.tags as string[]) ?? [],
    readingTime: rt.text,
    content,
    github: data.github as string | undefined,
    demo: data.demo as string | undefined,
  };
}
