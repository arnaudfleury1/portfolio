import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const projectsDirectory = path.join(process.cwd(), 'content', 'projects');

export type ProjectMeta = {
  slug: string;
  title: string;
  description: string;
  category: 'Produit' | 'Expérience' | 'Identité';
  year: string;
  cover: string;
  tags: string[];
  role: string;
  timeline: string;
  accent: string;
  featured: boolean;
};

export type Project = ProjectMeta & {
  content: string;
};

function parseProject(fileName: string): Project {
  const slug = fileName.replace(/\.mdx$/, '');
  const fullPath = path.join(projectsDirectory, fileName);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const stringFields = [
    'title',
    'description',
    'category',
    'year',
    'cover',
    'role',
    'timeline',
    'accent',
  ] as const;

  for (const field of stringFields) {
    if (typeof data[field] !== 'string' || !data[field]) {
      throw new Error(`Champ « ${field} » manquant dans ${fileName}`);
    }
  }

  if (!['Produit', 'Expérience', 'Identité'].includes(data.category)) {
    throw new Error(`Catégorie invalide dans ${fileName}`);
  }

  if (!Array.isArray(data.tags) || data.tags.some((tag) => typeof tag !== 'string')) {
    throw new Error(`Champ « tags » invalide dans ${fileName}`);
  }

  return {
    slug,
    title: data.title,
    description: data.description,
    category: data.category,
    year: data.year,
    cover: data.cover,
    tags: data.tags,
    role: data.role,
    timeline: data.timeline,
    accent: data.accent,
    featured: data.featured === true,
    content,
  };
}

function toProjectMeta(project: Project): ProjectMeta {
  return {
    slug: project.slug,
    title: project.title,
    description: project.description,
    category: project.category,
    year: project.year,
    cover: project.cover,
    tags: project.tags,
    role: project.role,
    timeline: project.timeline,
    accent: project.accent,
    featured: project.featured,
  };
}

export function getAllProjects(): ProjectMeta[] {
  if (!fs.existsSync(projectsDirectory)) return [];

  return fs
    .readdirSync(projectsDirectory)
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => toProjectMeta(parseProject(fileName)))
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.year.localeCompare(a.year);
    });
}

export function getProject(slug: string): Project | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const fileName = `${slug}.mdx`;
  const fullPath = path.join(projectsDirectory, fileName);
  if (!fs.existsSync(fullPath)) return null;
  return parseProject(fileName);
}

export function getAdjacentProjects(slug: string) {
  const projects = getAllProjects();
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: null, next: null };

  return {
    previous: projects[index - 1] ?? null,
    next: projects[index + 1] ?? null,
  };
}
