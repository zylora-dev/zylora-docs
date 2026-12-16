import { source } from '@/lib/source';

export const dynamic = 'force-static';

const SITE = 'https://docs.zylora.dev';

/** An index of the docs for agents and language models (https://llmstxt.org). */
export function GET() {
  const pages = source
    .getPages()
    .map((page) => `- [${page.data.title}](${SITE}${page.url}): ${page.data.description ?? ''}`);
  return new Response(
    [
      '# Zylora',
      '',
      '> Serverless GPUs: deploy Python functions, containers and models, and call them over HTTPS. Use the `zy` CLI, the Python or TypeScript SDK, or the REST API.',
      '',
      `- [Everything on one page](${SITE}/llms-full.txt)`,
      `- [OpenAPI specification](${SITE}/openapi.yaml)`,
      '',
      '## Docs',
      '',
      ...pages,
      '',
    ].join('\n'),
  );
}
