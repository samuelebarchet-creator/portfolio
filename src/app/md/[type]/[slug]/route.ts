import { getPost, thinkingPosts } from '@/lib/thinking';
import { getProject, projects } from '@/lib/projects';

/* Versioni in testo semplice di articoli e casi studio, servite come
   /thinking/<slug>.md e /projects/<slug>.md (rewrite in next.config.ts).
   Nascono dagli stessi dati delle pagine, quindi restano sempre allineate. */
const BASE = 'https://www.samuelebarchet.com';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...thinkingPosts.map((p) => ({ type: 'thinking', slug: p.slug })),
    ...projects.map((p) => ({ type: 'projects', slug: p.slug })),
  ];
}

const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');

function article(slug: string) {
  const p = getPost(slug);
  if (!p) return null;
  const dates = p.updated ? `Pubblicato: ${p.date}. Aggiornato: ${p.updated}.` : `Pubblicato: ${p.date}.`;
  const body = p.content.replace(/\]\(\//g, `](${BASE}/`);
  return `# ${p.title}\n\n> ${p.excerpt}\n\nAutore: Samuele Barchet, Brand & Digital Strategist. ${dates}\nPagina originale: ${BASE}/thinking/${p.slug}\n\n${body}\n`;
}

function project(slug: string) {
  const p = getProject(slug);
  if (!p) return null;
  const parts = [
    `# ${p.company}: caso studio`,
    `> ${p.description}`,
    `${list([`Anno: ${p.year}`, `Settore: ${p.tag}`, `Ruolo di Samuele Barchet: ${p.role}`])}\nPagina originale: ${BASE}/projects/${p.slug}`.replace('\nPagina', '\n- Pagina'),
    p.fullDescription,
    `## Cosa ho fatto\n\n${list(p.deliverables)}`,
  ];
  if (p.results.length) parts.push(`## Risultati\n\n${list(p.results)}`);
  if (p.links?.website) parts.push(`Sito del cliente: ${p.links.website}`);
  return parts.join('\n\n') + '\n';
}

export async function GET(_req: Request, { params }: { params: Promise<{ type: string; slug: string }> }) {
  const { type, slug } = await params;
  const md = type === 'thinking' ? article(slug) : type === 'projects' ? project(slug) : null;
  if (!md) return new Response('Not found', { status: 404 });
  return new Response(md, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      // La pagina da indicizzare è quella HTML.
      'X-Robots-Tag': 'noindex',
    },
  });
}
