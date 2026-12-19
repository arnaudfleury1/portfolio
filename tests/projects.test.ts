import { describe, expect, it } from 'vitest';
import { getAdjacentProjects, getAllProjects, getProject } from '@/lib/projects';

describe('contenu des projets', () => {
  it('charge tous les projets MDX avec des slugs uniques', () => {
    const projects = getAllProjects();
    const slugs = projects.map((project) => project.slug);

    expect(projects.length).toBeGreaterThanOrEqual(4);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(projects[0].featured).toBe(true);
  });

  it('charge le contenu éditorial et les métadonnées', () => {
    const project = getProject('nebula');

    expect(project).not.toBeNull();
    expect(project?.title).toBe('Nebula');
    expect(project?.tags).toContain('Three.js');
    expect(project?.content).toContain('## Une narration spatialisée');
  });

  it('refuse les slugs invalides ou inconnus', () => {
    expect(getProject('../layout')).toBeNull();
    expect(getProject('projet-inexistant')).toBeNull();
  });

  it('calcule la navigation entre projets', () => {
    const projects = getAllProjects();
    const { next } = getAdjacentProjects(projects[0].slug);

    expect(next?.slug).toBe(projects[1].slug);
  });
});
