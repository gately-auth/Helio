import { bn, h2, p, bullet, codeBlock, callout, step, accordion } from '../../blocks';

export const stepsBlockArticle = {
  id: 'steps-block',
  title: 'Steps',
  slug: 'steps-block',
  excerpt: 'Numbered step blocks with a connecting vertical line — ideal for installation guides, setup flows, and sequential instructions.',
  category_id: 'components',
  is_published: true,
  display_order: 5,
  sidebar_title: 'Steps' as string | null,
  icon: 'hugeicons:task-01' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('The Step block renders a numbered circle connected by a vertical line to the next step. Use it for any sequential process where order matters — installation, configuration, onboarding flows.'),

    h2('Live example'),
    step(1, 'Clone the repository', 'Run the command below to clone Helio to your local machine.', {
      code: { language: 'bash', code: 'git clone https://github.com/kayodeDcreative/Helio-by-Gately.git' },
    }),
    step(2, 'Install dependencies', 'Install all required packages with your preferred package manager.', {
      code: { language: 'bash', code: 'npm install' },
      calloutType: 'info',
      calloutText: 'This takes about 30 seconds on a fresh install.',
    }),
    step(3, 'Start the dev server', 'Astro starts on port 4321. Open your browser to see the result.', {
      code: { language: 'bash', code: 'npm run dev' },
      imageUrl: '/gately_og.png',
    }),
    step(4, 'Update your config', 'Open src/data/config.ts and update your branding.', {
      calloutType: 'tips',
      calloutText: 'Change portal_name and primary_color first — you\'ll see the whole site update instantly.',
    }),

    h2('Usage'),
    codeBlock(
      `import { bn, step } from '../../blocks';

content: bn([
  // Basic step — text only
  step(1, 'Install the SDK', 'Run the command below in your project root.'),

  // Step with code block
  step(2, 'Add your API key', 'Create a .env file and add your key.', {
    code: { language: 'bash', code: 'API_KEY=your-key-here' },
  }),

  // Step with image
  step(3, 'Open the dashboard', 'You should see the main dashboard.', {
    imageUrl: '/screenshots/dashboard.png',
  }),

  // Step with callout
  step(4, 'Deploy', 'Push to main to trigger a deploy.', {
    calloutType: 'tips',
    calloutText: 'Connect your GitHub repo to Cloudflare Pages for automatic deploys.',
  }),

  // Step with code + callout
  step(5, 'Verify', 'Check the build output.', {
    code: { language: 'bash', code: 'npm run build' },
    calloutType: 'info',
    calloutText: 'The build runs astro check first to catch TypeScript errors.',
  }),
])`,
      'typescript'
    ),

    h2('Signature'),
    codeBlock(
      `step(
  stepNumber: number,   // number shown in the circle
  stepTitle: string,    // bold heading
  body: string,         // description text (can be empty string '')
  opts?: {
    imageUrl?: string,          // image shown below the body text
    code?: {
      language: string,         // syntax language — 'bash', 'typescript', etc.
      code: string,             // the code content
    },
    calloutType?: string,       // 'info' | 'tips' | 'warning' | 'error' | 'success' | 'check' | 'note'
    calloutText?: string,       // callout message
  }
)`,
      'typescript'
    ),

    h2('Best practices'),
    bullet('Keep each step focused on a single action'),
    bullet('Start step titles with a verb — Install, Configure, Add, Run, Open'),
    bullet('Keep body text to 1–2 sentences — link to a separate article for complex steps'),
    bullet('Number steps sequentially starting from 1'),
    callout('tips', 'Combine steps with code blocks for the best developer experience — use a step to describe what to do, then follow it with a codeBlock showing the exact command.'),

    accordion('Can I skip step numbers?', 'You can pass any number to stepNumber — it\'s just displayed as text. So you could do 1, 2, 3a, 3b if needed, though plain numbers work best.'),
    accordion('Can I have sub-steps?', 'Not natively. For sub-steps, use a bullet list inside the step body text, or break the sub-steps into their own step blocks with a note that they are part of the parent step.'),
  ]),
};
