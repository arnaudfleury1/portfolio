import { describe, expect, it } from 'vitest';
import { buildMailto, cn, filterByCategory, formatIndex } from '@/lib/utils';

describe('utils', () => {
  it('fusionne les classes Tailwind sans conflit', () => {
    expect(cn('px-2', 'px-4', 'text-sm')).toBe('px-4 text-sm');
  });

  it('filtre les projets par catégorie', () => {
    const projects = [
      { category: 'Produit', title: 'Pulse' },
      { category: 'Expérience', title: 'Nebula' },
      { category: 'Produit', title: 'Orbit' },
    ];

    expect(filterByCategory(projects, 'Produit').map((project) => project.title)).toEqual([
      'Pulse',
      'Orbit',
    ]);
    expect(filterByCategory(projects, 'Tous')).toHaveLength(3);
  });

  it('formate les index sur deux chiffres', () => {
    expect(formatIndex(0)).toBe('01');
    expect(formatIndex(11)).toBe('12');
  });

  it('construit un lien e-mail encodé et nettoyé', () => {
    const link = buildMailto('hello@example.com', {
      name: '  Camille  ',
      email: ' camille@example.com ',
      message: '  Bonjour,\nParlons de votre projet.  ',
    });
    const [subject, body] = link.split('?')[1].split('&');

    expect(link.startsWith('mailto:hello@example.com?')).toBe(true);
    expect(decodeURIComponent(subject.replace('subject=', ''))).toBe(
      'Projet portfolio — Camille',
    );
    expect(decodeURIComponent(body.replace('body=', ''))).toContain(
      'E-mail : camille@example.com',
    );
    expect(decodeURIComponent(body.replace('body=', ''))).toContain(
      'Bonjour,\nParlons de votre projet.',
    );
  });
});
