import rss from '@astrojs/rss';
import * as contentful from 'contentful';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { excerpt } from '../lib/excerpt';

export async function GET(context) {
	const client = contentful.createClient({
		space: import.meta.env.CONTENTFUL_SPACE,
		accessToken: import.meta.env.CONTENTFUL_ACCESSTOKEN,
		environment: import.meta.env.CONTENTFUL_ENVIROMENT,
	});
	const { items } = await client.getEntries();

	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: items
			.sort((a, b) => new Date(b.sys.createdAt) - new Date(a.sys.createdAt))
			.map((post) => ({
				title: post.fields.title,
				description: excerpt(post.fields.markdown || post.fields.content || ''),
				pubDate: new Date(post.sys.createdAt),
				link: `/blog/${post.sys.id}/`,
			})),
	});
}
