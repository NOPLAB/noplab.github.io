import { marked } from 'marked';

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" };

/** The opening paragraphs of a post as plain text, for share cards and the RSS feed */
export function excerpt(markdown: string, max = 110): string {
	const html = marked.parse(markdown, { async: false });
	const text = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)]
		.map(([, p]) => p.replace(/<[^>]*>/g, ''))
		.join(' ')
		.replace(/&(amp|lt|gt|quot|#39);/g, (_, name) => ENTITIES[name])
		.replace(/\s+/g, ' ')
		.trim();
	const chars = [...text];
	return chars.length > max ? `${chars.slice(0, max - 1).join('')}…` : text;
}
