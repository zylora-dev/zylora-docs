import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

const stroke = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: 'Zylora Docs',
      url: '/docs',
    },
    links: [
      {
        type: 'icon',
        label: 'Dashboard',
        text: 'Dashboard',
        url: 'https://app.zylora.dev',
        icon: (
          <svg {...stroke} aria-hidden>
            <rect x="3" y="3" width="7" height="9" rx="1" />
            <rect x="14" y="3" width="7" height="5" rx="1" />
            <rect x="14" y="12" width="7" height="9" rx="1" />
            <rect x="3" y="16" width="7" height="5" rx="1" />
          </svg>
        ),
      },
      {
        type: 'icon',
        label: 'zylora.dev',
        text: 'zylora.dev',
        url: 'https://zylora.dev',
        icon: (
          <svg {...stroke} aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </svg>
        ),
      },
    ],
    githubUrl: 'https://github.com/zylora-dev/zylora-docs',
  };
}
