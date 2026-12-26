import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import rehypeMathjax from 'rehype-mathjax';
import rehypeMermaid from 'rehype-mermaid';
import remarkMath from 'remark-math';
import remarkDisplayMath from './src/plugins/remark-display-math.mjs';
import remarkUnderline from './src/plugins/remark-underline.mjs';

export default defineConfig({
  site: 'https://harshagadiraju.me',
  output: 'static',
  devToolbar: {
    enabled: false,
  },
  integrations: [mdx()],
  markdown: {
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid', 'math'],
    },
    shikiConfig: {
      theme: 'github-dark-dimmed',
    },
    processor: unified({
      remarkPlugins: [remarkUnderline, remarkMath, remarkDisplayMath],
      rehypePlugins: [
        [
          rehypeMermaid,
          {
            strategy: 'inline-svg',
            mermaidConfig: {
              theme: 'dark',
              themeVariables: {
                fontFamily: 'Cambria, "Hoefler Text", Georgia, serif',
                background: '#1e1f21',
                primaryColor: '#26282b',
                primaryTextColor: '#d4d6d9',
                primaryBorderColor: '#4e5259',
                lineColor: '#8e949c',
                secondaryColor: '#222427',
                tertiaryColor: '#1e1f21',
              },
            },
          },
        ],
        rehypeMathjax,
      ],
    }),
  },
});
