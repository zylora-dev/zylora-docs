import { source } from '@/lib/source';

export const dynamic = 'force-static';

/** Every docs page as Markdown, in one file. */
export async function GET() {
  const pages = await Promise.all(
    source.getPages().map(async (page) => {
      const body = await page.data.getText('processed');
      return `# ${page.data.title}\n\nhttps://docs.zylora.dev${page.url}\n\n${body}`;
    }),
  );
  return new Response(pages.join('\n\n---\n\n'));
}
