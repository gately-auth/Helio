import { bn, h2, p, bullet, codeBlock, callout, accordion, tabs } from '../../blocks';

export const askAiArticle = {
  id: 'ask-ai',
  title: 'Ask AI Panel',
  slug: 'ask-ai',
  excerpt: 'How the Ask AI panel works in Helio — local keyword search, no API key required, and how to enable it.',
  category_id: 'guides',
  is_published: true,
  display_order: 9,
  sidebar_title: 'Ask AI' as string | null,
  icon: 'hugeicons:artificial-intelligence-01' as string | null,
  created_at: '2026-04-01T00:00:00Z',
  updated_at: '2026-04-01T00:00:00Z',
  content: bn([
    p('The Ask AI panel is a conversational search interface built into Helio. It lets readers ask questions in natural language and get answers drawn from your documentation — no external AI service or API key required.'),

    h2('How it works'),
    p('The Ask AI panel uses local keyword search — not a large language model. When a reader submits a question, Helio:'),
    bullet('Tokenises the query into keywords'),
    bullet('Searches the in-memory article index for matches in titles, excerpts, and content'),
    bullet('Ranks results by relevance score'),
    bullet('Returns the top 3–5 matching articles with a generated summary'),
    p('Because everything runs in the browser against the local index, there is no API call, no latency from an external service, and no cost per query.'),
    callout('info', 'The AI panel is not a true LLM — it does not generate new text or answer questions that are not covered in your documentation. It is a smart search that presents existing content in a conversational format.'),

    h2('Enabling the Ask AI panel'),
    p('The panel is disabled by default. Enable it in src/data/config.ts:'),
    codeBlock(
`export const helpCenterConfig = {
  ai_answer_enabled: true,  // shows the Ask AI button in the header
};`,
      'typescript'
    ),
    p('Once enabled, an "Ask AI" button appears in the header. Clicking it opens the panel as a right-side drawer.'),

    h2('The Ask AI panel UI'),
    p('The panel has three sections:'),
    bullet('Input — a text area where readers type their question'),
    bullet('Answer — a generated summary drawn from the top matching articles'),
    bullet('Sources — the articles that contributed to the answer, with links'),
    p('Readers can ask follow-up questions and the panel maintains context within the session.'),

    h2('Improving AI answer quality'),
    p('Since the AI panel is powered by your content, the quality of answers depends directly on the quality of your documentation:'),
    bullet('Write clear, specific article titles — they are heavily weighted in search'),
    bullet('Write descriptive excerpts — they appear in the answer summary'),
    bullet('Cover common questions explicitly — if readers ask it, write an article about it'),
    bullet('Use consistent terminology — the same concept described with different words in different articles reduces match quality'),
    callout('tips', 'The most common question readers ask is "how do I...?" — make sure your getting started and guide articles answer the most frequent how-to questions directly.'),

    h2('Hosted AI features'),
    p('The Gately hosted version includes enhanced AI features powered by a real LLM:'),
    tabs([
      {
        label: 'Open source (local)',
        body: 'Keyword-based search. No API key. No external calls. Works offline. Answers are drawn from existing article content only.',
      },
      {
        label: 'Hosted (Gately)',
        body: 'LLM-powered answers. Generates new text synthesised from multiple articles. Handles questions not explicitly covered in docs. Tracks which questions are asked most frequently. Suggests articles to write based on unanswered questions.',
      },
    ]),

    accordion('Can I connect the Ask AI panel to OpenAI or Claude?', 'Yes — replace the search logic in src/components/help-center/AIChatPanel.tsx with an API call to your preferred LLM. Pass the article content as context in the system prompt. The UI stays the same.'),
    accordion('Does the AI panel index all articles automatically?', 'Yes — the same index used by Cmd+K search is used by the AI panel. All published articles are indexed automatically when the page loads.'),
    accordion('Can I disable the Ask AI panel on specific pages?', 'The panel is global — it is shown or hidden based on the ai_answer_enabled config value. There is no per-page toggle in the current version.'),
  ]),
};
