import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schema } from './sanity/schema'
import { aiAgentPlugin } from './sanity/plugins/AIAgentTool'
import { StudioNavbar } from './sanity/components/StudioNavbar'

export default defineConfig({
  basePath: '/admin',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID as string || 'YOUR_PROJECT_ID',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET as string || 'production',
  schema,
  plugins: [
    structureTool(),
  ],
  tools: [
    aiAgentPlugin,
  ],
  studio: {
    components: {
      navbar: StudioNavbar,
    },
  },
})
