import { defineDocs, defineConfig } from 'fumadocs-mdx/config';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    // Plain Markdown of each page, for /llms-full.txt.
    postprocess: { includeProcessedMarkdown: true },
  },
});

export default defineConfig();
