import { defineConfig, buildLegacyTheme } from 'sanity'
import { structureTool } from 'sanity/structure'
import { 
  DocumentTextIcon, 
  UsersIcon, 
  TagIcon, 
  EnvelopeIcon 
} from '@sanity/icons'
import { schema } from './sanity/schema'
import { aiAgentPlugin } from './sanity/plugins/AIAgentTool'
import { StudioNavbar } from './sanity/components/StudioNavbar'
import { StudioLogo } from './sanity/components/StudioLogo'

const props = {
  '--my-white': '#ffffff',
  '--my-black': '#0a0a1a',
  '--my-brand': '#0039FF',
  '--my-brand-light': '#e8eeff',
  '--my-focus': '#0039FF',
  '--my-shadow-sm': '0 2px 8px rgba(0,57,255,0.08)',
}

export const theme = buildLegacyTheme({
  /* Base */
  '--black': props['--my-black'],
  '--white': props['--my-white'],

  /* Brand */
  '--gray': '#6b7280',
  '--gray-base': '#6b7280',

  /* Component: button */
  '--component-bg': props['--my-white'],
  '--component-text-color': props['--my-black'],

  /* Default button */
  '--default-button-color': '#6b7280',
  '--default-button-primary-color': props['--my-brand'],
  '--default-button-success-color': '#10b981',
  '--default-button-warning-color': '#f59e0b',
  '--default-button-danger-color': '#ef4444',

  /* State */
  '--state-info-color': props['--my-brand'],
  '--state-success-color': '#10b981',
  '--state-warning-color': '#f59e0b',
  '--state-danger-color': '#ef4444',

  /* Navbar */
  '--main-navigation-color': props['--my-brand'],
  '--main-navigation-color--inverted': props['--my-white'],

  /* Focus */
  '--focus-color': props['--my-brand'],
})

export default defineConfig({
  name: 'conninter',
  title: 'Conninter CMS',
  basePath: '/admin',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID as string || 'sor7rfbm',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET as string || 'production',
  theme,
  schema,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Posts')
              .icon(DocumentTextIcon)
              .child(S.documentTypeList('post')),
            S.listItem()
              .title('Authors')
              .icon(UsersIcon)
              .child(S.documentTypeList('author')),
            S.listItem()
              .title('Categories')
              .icon(TagIcon)
              .child(S.documentTypeList('category')),
            S.listItem()
              .title('Newsletter Subscribers')
              .icon(EnvelopeIcon)
              .child(S.documentTypeList('subscriber')),
          ]),
    }),
  ],
  tools: [
    aiAgentPlugin,
  ],
  studio: {
    components: {
      logo: StudioLogo,
      navbar: StudioNavbar,
    },
  },
})
