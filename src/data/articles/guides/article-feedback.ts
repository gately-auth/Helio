import { bn, h2, p, bullet, codeBlock, callout, accordion } from '../../blocks';

export const articleFeedbackArticle = {
  id: 'article-feedback',
  title: 'Article Feedback',
  slug: 'article-feedback',
  excerpt: 'How the article feedback widget works — thumbs up/down ratings, collecting responses, and using feedback to improve your docs.',
  category_id: 'guides',
  is_published: true,
  display_order: 8,
  sidebar_title: 'Article Feedback' as string | null,
  icon: 'hugeicons:thumbs-up' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('Every article in Helio includes a feedback widget at the bottom — a simple thumbs up / thumbs down prompt that asks readers "Was this article helpful?". It is one of the most valuable signals for improving your documentation.'),

    h2('How it works'),
    p('The feedback widget renders at the bottom of every article page. When a reader clicks thumbs up or thumbs down, the response is recorded. After clicking, the widget shows a thank-you message and optionally prompts for a written comment.'),
    p('The widget is implemented in src/components/help-center/ArticleFeedback.tsx.'),

    h2('What feedback tells you'),
    bullet('Which articles readers find helpful vs confusing'),
    bullet('Which articles need to be rewritten or expanded'),
    bullet('Which topics generate the most negative feedback (common pain points)'),
    bullet('Whether a recent update improved or worsened an article'),
    callout('tips', 'Sort your articles by negative feedback rate to find the highest-priority documentation improvements. Articles with high traffic and high negative feedback are the most impactful to fix.'),

    h2('Feedback in the hosted version'),
    p('In the Gately hosted version, feedback responses are stored in your project dashboard. You can view:'),
    bullet('Per-article helpful/not helpful counts and percentages'),
    bullet('Written comments from readers'),
    bullet('Feedback trends over time'),
    bullet('Articles sorted by feedback score'),
    callout('info', 'Feedback collection requires the hosted Gately version. In the self-hosted open source version, the widget renders but responses are not persisted unless you connect your own backend.'),

    h2('Connecting your own feedback backend'),
    p('To store feedback in your own system, update the handleFeedback function in ArticleFeedback.tsx:'),
    codeBlock(
`// src/components/help-center/ArticleFeedback.tsx
const handleFeedback = async (helpful: boolean) => {
  await fetch('/api/feedback', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      articleId: article.id,
      articleSlug: article.slug,
      helpful,
      timestamp: new Date().toISOString(),
    }),
  });
};`,
      'typescript'
    ),

    h2('Hiding the feedback widget'),
    p('To hide the feedback widget on all articles, remove the ArticleFeedback component from ArticlePageWrapper.tsx. To hide it on specific articles, add a show_feedback: false field to the article object and conditionally render the component.'),

    accordion('Can I add a text input for written feedback?', 'Yes — the ArticleFeedback component can be extended to show a textarea after the thumbs down click. Add a state variable for the comment and a submit handler that sends it to your backend.'),
    accordion('Does feedback affect SEO?', 'No — the feedback widget is client-side only and has no effect on page content or meta tags.'),
  ]),
};
